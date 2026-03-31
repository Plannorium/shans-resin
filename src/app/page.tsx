import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { GalleryTeaser } from "@/components/GalleryTeaser";
import { CustomOrder } from "@/components/CustomOrder";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <Hero />
      <About />
      <GalleryTeaser />
      <CustomOrder />
      <Footer />
    </main>
  );
}
