import FloatingNavbar from "@/components/FloatingNavbar";
import Hero from "@/components/Hero";
import HeroTagline from "@/components/HeroTagline";
import About from "@/components/About";
import Services from "@/components/Services";
import { TestimonialsSection } from "@/components/ui/testimonials-columns-1";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative z-0">
      <FloatingNavbar />
      <Hero />
      <HeroTagline />
      <About />
      <Services />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
