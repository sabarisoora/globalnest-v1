import type { Metadata } from "next";
import ProductHero from "@/components/product/ProductHero";
import Workflow from "@/components/product/Workflow";
import ProductCTA from "@/components/product/ProductCTA";

export const metadata: Metadata = {
  title: "GlobalNest Verify — How it works",
  description:
    "Upload documents, get AI analysis, see risk assessment, and receive a full verification summary with GlobalNest Verify.",
};

export default function ProductPage() {
  return (
    <>
      <ProductHero />
      <Workflow />
      <ProductCTA />
    </>
  );
}
