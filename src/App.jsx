import { useCallback, useEffect, useState } from "react";
import { ProjectDialog } from "./components/ProjectDialog";
import { SiteHeader } from "./components/SiteHeader";
import { navItems } from "./data/profile";
import { projects } from "./data/projects";
import { HomePage } from "./pages/HomePage";
import { ResumePage } from "./pages/ResumePage";


const defaultTitle = "Ruochen Feng - Data Science and ML Systems";
const defaultDescription =
  "Ruochen Feng is a data scientist and engineer working on forecasting, machine-learning systems, evidence retrieval, and research tooling.";

function setMeta(project) {
  const description = document.querySelector('meta[name="description"]');
  if (project) {
    document.title = `${project.title} - Ruochen Feng`;
    description?.setAttribute("content", project.deck);
  } else {
    document.title = defaultTitle;
    description?.setAttribute("content", defaultDescription);
  }
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState(null);
  const isResumePage = /^\/resume\/?$/.test(window.location.pathname);

  useEffect(() => {
    if (isResumePage) {
      document.title = "Resume - Ruochen Feng";
      return undefined;
    }

    const sectionIds = ["home", ...navItems.map((item) => item.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -62% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [isResumePage]);

  useEffect(() => {
    if (isResumePage) return undefined;

    const openFromPath = () => {
      const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
      const project = projects.find((item) => item.slug === slug) || null;
      setActiveProject(project);
      setMeta(project);
    };

    openFromPath();
    window.addEventListener("popstate", openFromPath);
    return () => window.removeEventListener("popstate", openFromPath);
  }, [isResumePage]);

  const openProject = useCallback((project) => {
    setActiveProject(project);
    setMeta(project);
    window.history.pushState({ project: project.slug }, "", `/projects/${project.slug}`);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
    setMeta(null);
    window.history.pushState({}, "", "/");
  }, []);

  if (isResumePage) return <ResumePage />;

  return (
    <div className="site-shell">
      <SiteHeader activeSection={activeSection} />
      <HomePage openProject={openProject} />
      {activeProject ? <ProjectDialog project={activeProject} onClose={closeProject} /> : null}
    </div>
  );
}

export default App;
