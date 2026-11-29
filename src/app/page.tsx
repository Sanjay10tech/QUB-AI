import { About } from "@/components/sections/About";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <Services />
      <Industries />
      <Work />
      <About />
      <Process />
      <Testimonials />
      <Careers />
      <Contact />
      <CtaBand />
    </>
  );
}
