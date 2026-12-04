import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import PopularDestinations from "@/components/home/PopularDestinations";
import GallerySection from "@/components/home/GallerySection";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <AboutSection />
          <PopularDestinations />
        </div>
        <GallerySection />
      </div>
    </>
  );
}
