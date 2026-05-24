import type { Metadata } from "next";
import { MasterPortfolioMockup } from "@/components/lab/MasterPortfolioMockup";

export const metadata: Metadata = {
  title: "Master Portfolio Mockup · VideoMoment",
  description: "Lusion-style horizontal scroll case study mockup",
  robots: { index: false, follow: false },
};

export default function MasterPortfolioMockupPage() {
  return <MasterPortfolioMockup />;
}
