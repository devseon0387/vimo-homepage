import type { Metadata } from "next";
import ParticleLogo from "@/components/prototype/ParticleLogo";

export const metadata: Metadata = {
  title: "Prototype · Particle Logo | VideoMoment Lab",
  description: "Particle text formation prototype",
  robots: { index: false, follow: false },
};

export default function PrototypePage() {
  return <ParticleLogo />;
}
