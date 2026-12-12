import About from "@/components/About";
import Categories from "@/components/Categories";
import CTA from "@/components/Cta";
import FAQ from "@/components/Faq";
import Form from "@/components/Form";
import Hero from "@/components/Hero";
import HowWork from "@/components/HowWork";
import Industries from "@/components/Industries";
import FeatureMarquee from "@/components/Maequee";
import Price from "@/components/Price";
import Products from "@/components/Products";
import VideosSection from "@/components/VideosSection";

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
      <link
        rel="preload"
        as="image"
        href="/hero-1-1024.webp"
        imageSrcSet="/hero-1-640.webp 640w, /hero-1-1024.webp 1024w, /hero-1-1596.webp 1596w"
        imageSizes="100vw"
        fetchPriority="high"
      />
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