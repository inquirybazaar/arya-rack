import About from "@/components/About";
import Categories from "@/components/Categories";
import CTA from "@/components/Cta";
import FAQ from "@/components/Faq";
import Form from "@/components/Form";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowWork from "@/components/HowWork";
import Industries from "@/components/Industries";
import FeatureMarquee from "@/components/Maequee";
import Price from "@/components/Price";
import Products from "@/components/Products";
import VideosSection from "@/components/VideosSection";
import { Heading2 } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Display Rack Manufacturer in Delhi | Arya Insulation",
  description:
    "Arya Insulation manufactures supermarket display racks, retail shelving and store fixtures in Delhi. Explore the product range and discuss your store requirements.",
  keywords: [
    "display rack manufacturer",
    "supermarket display rack manufacturer in Delhi",
    "retail display rack supplier",
    "supermarket rack manufacturer",
    "display rack supplier in Delhi",
  ],
  alternates: {
    canonical: "https://displayrackmanufacturer.co.in/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <div className="flex flex-col">
        <div className="order-3 md:order-2">
          <About />
        </div>

        <div className="order-1 md:order-2">
          <Categories />
        </div>
      </div>
      <CTA />
      <VideosSection />
      <Products />
      <Industries />
      <Price />
      <FeatureMarquee />
      <HowWork />
      <FAQ />
      <Form />
    </>
  );
}
