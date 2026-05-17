import { Hero } from "@/components/home/Hero";
import { PracticesSection } from "@/components/home/PracticesSection";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <Hero />
      <PracticesSection />
    </>
  );
}
