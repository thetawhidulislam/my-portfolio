import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Portfolio } from "@/components/portfolio";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Education } from "@/components/education";
import { Journey } from "@/components/journey";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Education />
        <Journey />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
