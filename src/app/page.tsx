import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Technologies from "@/components/Technologies";

export default function HomePage() {
  return (
    <main className="pt-10">
      <Hero />
      <About />
      <Technologies />
      <Portfolio />
      <Contact />
    </main>
  );
}
