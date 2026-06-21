import Hero from "@/components/home/Hero";
import Problem from "@/components/home/Problem";
import Solution from "@/components/home/Solution";
import TrustLayer from "@/components/home/TrustLayer";
import ProductPreview from "@/components/home/ProductPreview";
import Vision from "@/components/home/Vision";
import HomeCTA from "@/components/home/HomeCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <TrustLayer />
      <ProductPreview />
      <Vision />
      <HomeCTA />
    </>
  );
}
