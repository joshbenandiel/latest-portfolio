import { About } from "@/components/About";
import { Intro } from "@/components/Intro";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";

export default function HomePage() {
  return (
    <>
      <Intro />
      <Projects />
      <Process />
      <About />
    </>
  );
}
