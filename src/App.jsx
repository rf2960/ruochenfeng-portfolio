import { useCallback, useEffect, useState } from "react";
import { ProjectDialog } from "./components/ProjectDialog";
import { SiteHeader } from "./components/SiteHeader";
import { navItems } from "./data/profile";
import { projects } from "./data/projects";
import { siteMeta, staticRoutes } from "./data/siteMeta";
import { HomePage } from "./pages/HomePage";
import { ResumePage } from "./pages/ResumePage";


function setMeta(project = null, routePath = "/") {
  const route = staticRoutes.find((item) => item.path === routePath) || staticRoutes[0];
  const title = project ? `${project.title} - Ruochen Feng` : route.title;
  const description = project?.metaDescription || project?.deck || route.description;
  const canonicalUrl = new URL(routePath, siteMeta.url).href;

  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState(null);
  const isResumePage = /^\/resume\/?$/.test(window.location.pathname);

  useEffect(() => {
    if (isResumePage) {
      setMeta(null, "/resume/");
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
      setMeta(project, project ? `/projects/${project.slug}/` : "/");
    };

    openFromPath();
    window.addEventListener("popstate", openFromPath);
    return () => window.removeEventListener("popstate", openFromPath);
  }, [isResumePage]);

  const openProject = useCallback((project) => {
    setActiveProject(project);
    setMeta(project, `/projects/${project.slug}/`);
    window.history.pushState(
      { project: project.slug, fromPortfolio: true },
      "",
      `/projects/${project.slug}/`,
    );
  }, []);

  const closeProject = useCallback(() => {
    if (window.history.state?.fromPortfolio) {
      window.history.back();
      return;
    }
    setActiveProject(null);
    setMeta(null, "/");
    window.history.replaceState({}, "", "/");
  }, []);

  if (isResumePage) return <ResumePage />;

  return (
    <div className="site-shell">
      <div id="site-content">
        <SiteHeader activeSection={activeSection} />
        <HomePage openProject={openProject} />
      </div>
      {activeProject ? <ProjectDialog project={activeProject} onClose={closeProject} /> : null}
    </div>
  );
}

export default App;
