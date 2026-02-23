import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Services",
  description: "Explore our capabilities in Digital Marketing, Web Development, Branding, and SEO Optimization.",
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
