"use client";
import { useEffect, useRef } from "react";

export default function FluidSimulation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl2", { alpha: true });
    if (!gl) {
      console.warn("WebGL2 not available");
      return;
    }

    // Required extensions for fluid sim
    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("OES_texture_float_linear");
    const halfFloat = gl.getExtension("OES_texture_half_float_linear");
    gl.getExtension("EXT_color_buffer_half_float");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // 128 is the sweet spot for visual detail without crashing the GPU
    const simRes = 128;
    const dyeRes = 512;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        const rect = parent.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const quad = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // --- Shaders ---
    const VERT = `#version 300 es
    precision highp float;
    in vec2 aPosition;
    out vec2 vUv;
    out vec2 vL;
    out vec2 vR;
    out vec2 vT;
    out vec2 vB;
    uniform vec2 texelSize;
    void main() {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }`;

    // Advanced Advection uses Bilerp
    const FRAG_ADVECT = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uSource;
    uniform sampler2D uVelocity;
    uniform float uDt;
    uniform float uDissipation;
    uniform vec2 texelSize;
    out vec4 outColor;
    void main() {
        vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * texelSize;
        // Clamp to prevent out of bounds reading and NaN spread
        coord = clamp(coord, vec2(0.5) * texelSize, vec2(1.0) - vec2(0.5) * texelSize);
        vec4 result = uDissipation * texture(uSource, coord);
        // Soft clamp velocity to prevent numeric explosions
        outColor = clamp(result, -1000.0, 1000.0);
    }`;

    // Divergence
    const FRAG_DIV = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    out vec4 outColor;
    void main() {
        float L = texture(uVelocity, vL).x;
        float R = texture(uVelocity, vR).x;
        float T = texture(uVelocity, vT).y;
        float B = texture(uVelocity, vB).y;
        outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
    }`;

    // Curl (vorticity)
    const FRAG_CURL = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    out vec4 outColor;
    void main() {
        float L = texture(uVelocity, vL).y;
        float R = texture(uVelocity, vR).y;
        float T = texture(uVelocity, vT).x;
        float B = texture(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        outColor = vec4(vorticity * 0.5, 0.0, 0.0, 1.0);
    }`;

    // Vorticity Confinement (Adds energy back to swirls)
    const FRAG_VORTICITY = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float uCurlValue;
    uniform float uDt;
    out vec4 outColor;
    void main() {
        float L = texture(uCurl, vL).x;
        float R = texture(uCurl, vR).x;
        float T = texture(uCurl, vT).x;
        float B = texture(uCurl, vB).x;
        float C = texture(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), R - L);
        force /= length(force) + 0.00001; // Avoid divide by zero
        force *= uCurlValue * C;
        force.y *= -1.0;
        vec2 vel = texture(uVelocity, vUv).xy;
        outColor = vec4(clamp(vel + force * uDt, -1000.0, 1000.0), 0.0, 1.0);
    }`;

    // Pressure Solve
    const FRAG_PRESS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;
    out vec4 outColor;
    void main() {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        float div = texture(uDivergence, vUv).x;
        outColor = vec4((L + R + T + B - div) * 0.25, 0.0, 0.0, 1.0);
    }`;

    // Gradient Subtract
    const FRAG_GRAD = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uPressure;
    out vec4 outColor;
    void main() {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        vec2 vel = texture(uVelocity, vUv).xy;
        vel.xy -= vec2(R - L, T - B) * 0.5;
        outColor = vec4(vel, 0.0, 1.0);
    }`;

    // Splatter (inject color/velocity)
    const FRAG_SPLAT = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uTarget;
    uniform vec2 point;
    uniform vec3 color;
    uniform float radius;
    uniform float aspectRatio;
    out vec4 outColor;
    void main() {
        vec2 p = vUv - point;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        outColor = vec4(base + splat, 1.0);
    }`;

    const FRAG_DISPLAY = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uDye;
    out vec4 outColor;
    void main() {
        vec3 c = texture(uDye, vUv).rgb;
        outColor = vec4(c, 1.0);
    }`;

    const compile = (fsSource: string) => {
      const p = gl.createProgram()!;
      const vs = gl.createShader(gl.VERTEX_SHADER)!;
      gl.shaderSource(vs, VERT);
      gl.compileShader(vs);
      const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
      gl.shaderSource(fs, fsSource);
      gl.compileShader(fs);
      gl.attachShader(p, vs);
      gl.attachShader(p, fs);
      gl.linkProgram(p);
      return p;
    };

    const programs = {
      advect: compile(FRAG_ADVECT),
      div: compile(FRAG_DIV),
      curl: compile(FRAG_CURL),
      vorticity: compile(FRAG_VORTICITY),
      press: compile(FRAG_PRESS),
      grad: compile(FRAG_GRAD),
      splat: compile(FRAG_SPLAT),
      display: compile(FRAG_DISPLAY),
    };

    const formatType = gl.HALF_FLOAT;

    const createFBO = (w: number, h: number, internalFormat: number, format: number) => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, formatType, null);

      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { tex, fbo };
    };

    const velocity = { a: createFBO(simRes, simRes, gl.RG16F, gl.RG), b: createFBO(simRes, simRes, gl.RG16F, gl.RG) };
    const dye = { a: createFBO(dyeRes, dyeRes, gl.RGBA16F, gl.RGBA), b: createFBO(dyeRes, dyeRes, gl.RGBA16F, gl.RGBA) };
    const pressure = { a: createFBO(simRes, simRes, gl.R16F, gl.RED), b: createFBO(simRes, simRes, gl.R16F, gl.RED) };
    const divergence = createFBO(simRes, simRes, gl.R16F, gl.RED);
    const curl = createFBO(simRes, simRes, gl.R16F, gl.RED);

    // Physics parameters
    const DENSITY_DISSIPATION = 0.98; // How fast color fades
    const VELOCITY_DISSIPATION = 0.99; // How fast fluid stops moving
    const VORTICITY = 30.0; // Curl strength (fluid feeling)
    const SPLAT_RADIUS = 0.002; // A bit larger to be visible
    const SPLAT_FORCE = 6000.0; // Restored high force but tracking is clamped

    let pointer = { x: 0.5, y: 0.5, dx: 0, dy: 0, moved: false, color: [0.6, 0.2, 1.0] };

    const updatePointer = (e: MouseEvent | TouchEvent) => {
      let clientX = 0, clientY = 0;
      if (e instanceof MouseEvent) {
        clientX = e.clientX;
        clientY = e.clientY;
      } else if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }
      const rect = canvas.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = 1 - (clientY - rect.top) / rect.height;
      if (!pointer.moved) {
        pointer.dx = 0;
        pointer.dy = 0;
      } else {
        pointer.dx = Math.max(-0.5, Math.min(0.5, x - pointer.x)) * 5.0; // scale up movement
        pointer.dy = Math.max(-0.5, Math.min(0.5, y - pointer.y)) * 5.0;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.moved = true;
    };

    window.addEventListener("mousemove", updatePointer);
    window.addEventListener("touchmove", updatePointer, { passive: true });

    const bind = (prog: WebGLProgram) => {
      gl.useProgram(prog);
      const loc = gl.getAttribLocation(prog, "aPosition");
      gl.enableVertexAttribArray(loc);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    };

    let last = performance.now();

    const loop = () => {
      let dt = Math.min((performance.now() - last) / 1000, 0.016);
      last = performance.now();

      const aspect = canvas.width / canvas.height;

      // 1. Splat (Apply inputs)
      if (pointer.moved) {
        const dx = pointer.dx * SPLAT_FORCE;
        const dy = pointer.dy * SPLAT_FORCE;

        gl.viewport(0, 0, simRes, simRes);
        bind(programs.splat);
        gl.uniform1i(gl.getUniformLocation(programs.splat, "uTarget"), 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);
        gl.uniform2f(gl.getUniformLocation(programs.splat, "point"), pointer.x, pointer.y);
        gl.uniform3f(gl.getUniformLocation(programs.splat, "color"), dx, dy, 0.0);
        gl.uniform1f(gl.getUniformLocation(programs.splat, "radius"), SPLAT_RADIUS);
        gl.uniform1f(gl.getUniformLocation(programs.splat, "aspectRatio"), aspect);
        gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.b.fbo);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        [velocity.a, velocity.b] = [velocity.b, velocity.a];

        gl.viewport(0, 0, dyeRes, dyeRes);
        gl.bindTexture(gl.TEXTURE_2D, dye.a.tex);
        gl.uniform3f(gl.getUniformLocation(programs.splat, "color"), pointer.color[0], pointer.color[1], pointer.color[2]);
        gl.uniform1f(gl.getUniformLocation(programs.splat, "radius"), SPLAT_RADIUS * 2.5);
        gl.bindFramebuffer(gl.FRAMEBUFFER, dye.b.fbo);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        [dye.a, dye.b] = [dye.b, dye.a];

        // Slightly shift color for dynamic trails
        pointer.color[0] = Math.max(0.2, (pointer.color[0] + 0.01) % 1.0);
        pointer.color[1] = Math.max(0.1, (pointer.color[1] + 0.005) % 0.8);
        pointer.moved = false; // Need new movement to splat again
      }

      // 2. Curl
      gl.viewport(0, 0, simRes, simRes);
      bind(programs.curl);
      gl.uniform1i(gl.getUniformLocation(programs.curl, "uVelocity"), 0);
      gl.uniform2f(gl.getUniformLocation(programs.curl, "texelSize"), 1 / simRes, 1 / simRes);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);
      gl.bindFramebuffer(gl.FRAMEBUFFER, curl.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // 3. Vorticity
      bind(programs.vorticity);
      gl.uniform1i(gl.getUniformLocation(programs.vorticity, "uVelocity"), 0);
      gl.uniform1i(gl.getUniformLocation(programs.vorticity, "uCurl"), 1);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, curl.tex);
      gl.uniform1f(gl.getUniformLocation(programs.vorticity, "uCurlValue"), VORTICITY);
      gl.uniform1f(gl.getUniformLocation(programs.vorticity, "uDt"), dt);
      gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.b.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      [velocity.a, velocity.b] = [velocity.b, velocity.a];

      // 4. Divergence
      bind(programs.div);
      gl.uniform1i(gl.getUniformLocation(programs.div, "uVelocity"), 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);
      gl.bindFramebuffer(gl.FRAMEBUFFER, divergence.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // 5. Clear Pressure Output
      gl.clearColor(0.0, 0.0, 0.0, 1.0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pressure.a.fbo);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // 6. Pressure Solve (Jacobi iter)
      bind(programs.press);
      gl.uniform1i(gl.getUniformLocation(programs.press, "uPressure"), 0);
      gl.uniform1i(gl.getUniformLocation(programs.press, "uDivergence"), 1);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, divergence.tex);
      for (let i = 0; i < 20; i++) {
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pressure.a.tex);
        gl.bindFramebuffer(gl.FRAMEBUFFER, pressure.b.fbo);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        [pressure.a, pressure.b] = [pressure.b, pressure.a];
      }

      // 7. Gradient Subtract
      bind(programs.grad);
      gl.uniform1i(gl.getUniformLocation(programs.grad, "uVelocity"), 0);
      gl.uniform1i(gl.getUniformLocation(programs.grad, "uPressure"), 1);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, pressure.a.tex);
      gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.b.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      [velocity.a, velocity.b] = [velocity.b, velocity.a];

      // 8. Advection
      bind(programs.advect);
      gl.uniform1i(gl.getUniformLocation(programs.advect, "uVelocity"), 1);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);

      // Advect Velocity
      gl.viewport(0, 0, simRes, simRes);
      gl.uniform1i(gl.getUniformLocation(programs.advect, "uSource"), 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, velocity.a.tex);
      gl.uniform1f(gl.getUniformLocation(programs.advect, "uDt"), dt);
      gl.uniform1f(gl.getUniformLocation(programs.advect, "uDissipation"), VELOCITY_DISSIPATION);
      gl.uniform2f(gl.getUniformLocation(programs.advect, "texelSize"), 1 / simRes, 1 / simRes);
      gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.b.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      [velocity.a, velocity.b] = [velocity.b, velocity.a];

      // Advect Dye
      gl.viewport(0, 0, dyeRes, dyeRes);
      gl.uniform1i(gl.getUniformLocation(programs.advect, "uSource"), 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, dye.a.tex);
      gl.uniform1f(gl.getUniformLocation(programs.advect, "uDissipation"), DENSITY_DISSIPATION);
      gl.uniform2f(gl.getUniformLocation(programs.advect, "texelSize"), 1 / simRes, 1 / simRes); // Advection velocity comes from simRes
      gl.bindFramebuffer(gl.FRAMEBUFFER, dye.b.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      [dye.a, dye.b] = [dye.b, dye.a];

      // 9. Display
      gl.viewport(0, 0, canvas.width, canvas.height);
      bind(programs.display);
      gl.uniform1i(gl.getUniformLocation(programs.display, "uDye"), 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, dye.a.tex);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", updatePointer);
      window.removeEventListener("touchmove", updatePointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 5,
        mixBlendMode: "screen"
      }}
    />
  );
}
