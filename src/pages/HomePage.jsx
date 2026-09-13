import { About } from "../sections/About";
import { Contact } from "../sections/Contact";
import { Experience } from "../sections/Experience";
import { Hero } from "../sections/Hero";
import { Research } from "../sections/Research";
import { SelectedWork } from "../sections/SelectedWork";


export function HomePage({ openProject }) {
  return (
    <main>
      <Hero />
      <Experience />
      <SelectedWork openProject={openProject} />
      <Research />
      <About />
      <Contact />
    </main>
  );
}
