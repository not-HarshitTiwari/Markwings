import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "About Us",
  description: "Learn about Markwings, our leadership, and our journey as a premium digital agency.",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
