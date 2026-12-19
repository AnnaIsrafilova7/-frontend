import Hero from "@/components/home/Hero";
import WhySheki from "@/components/home/WhySheki";
import PopularDestinations from "@/components/home/PopularDestinations";
import AboutSection from "@/components/home/AboutSection";
import GallerySection from "@/components/home/GallerySection";
import CtaBanner from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6">
        <WhySheki />
        <PopularDestinations />
        <AboutSection />
        <GallerySection />
        <CtaBanner />
      </div>
    </>
  );
}
