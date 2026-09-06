import Hero from "@/components/home/Hero";
import TrackRecord from "@/components/home/TrackRecord";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import Process from "@/components/home/Process";
import About from "@/components/home/About";
import WhyMe from "@/components/home/WhyMe";

export default function Home() {
  return (
    <>
      <Hero />
      <TrackRecord />
      <Projects />
      <Skills />
      <Process />
      <About />
      <WhyMe />
    </>
  );
}
