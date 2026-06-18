import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { FloatingBackground } from "@/components/FloatingBackground";
import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <FloatingBackground />
        <Hero />
        <Experience />
        <Gallery />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
