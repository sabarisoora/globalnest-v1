import type { Metadata } from "next";
import PropertyHeader from "@/components/demo/PropertyHeader";
import VerificationBreakdown from "@/components/demo/VerificationBreakdown";
import RiskAndReport from "@/components/demo/RiskAndReport";

export const metadata: Metadata = {
  title: "Palm View Residence — Demo Trust Report | GlobalNest",
  description:
    "A real example of a GlobalNest Verify trust report: ownership status, developer verification, document checks, and risk analysis for a Dubai Marina property.",
};

export default function DemoPage() {
  return (
    <>
      <PropertyHeader />
      <VerificationBreakdown />
      <RiskAndReport />
    </>
  );
}
