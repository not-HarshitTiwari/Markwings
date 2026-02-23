import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Portfolio",
  description: "Browse our selected works, case studies, and award-winning digital projects.",
});

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
