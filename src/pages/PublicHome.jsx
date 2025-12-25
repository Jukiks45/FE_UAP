import PublicLayout from "../layouts/PublicLayout";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Portfolio from "../sections/Portfolio";
import Process from "../sections/Process";
import WhyUs from "../sections/WhyUs";
import Stats from "../sections/Stats";
import Testimoni from "../sections/Testimoni";
import Contact from "../sections/Contact";

export default function PublicHome() {
  return (
    <PublicLayout>
      <Hero />
      <Services />
      <Process />
      <WhyUs />
      <Stats />
      <Portfolio />
      <Testimoni />
      <Contact />
    </PublicLayout>
  );
}
