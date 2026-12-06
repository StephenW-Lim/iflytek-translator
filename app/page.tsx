import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { Stats, Capabilities, Business, Travel } from "@/components/SectionsA";
import { Students, Steps } from "@/components/SectionsB";
import { DemoSection, Voices, Specs, Closing, Footer } from "@/components/SectionsC";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Capabilities />
        <Business />
        <Travel />
        <Students />
        <Steps />
        <DemoSection />
        <Voices />
        <Specs />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
