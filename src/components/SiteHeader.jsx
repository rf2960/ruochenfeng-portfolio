import { useState } from "react";
import { links, navItems } from "../data/profile";


export function SiteHeader({ activeSection, compact = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href={compact ? "/" : "#home"} aria-label="Ruochen Feng, home">
        <span className="brand-mark">RF</span>
        <span className="brand-name">Ruochen Feng</span>
      </a>
      {compact ? <span className="header-spacer" aria-hidden="true" /> : (
        <>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span aria-hidden="true">{menuOpen ? "Close" : "Menu"}</span>
            <span className="sr-only">Toggle navigation</span>
          </button>
          <nav
            className={`site-nav ${menuOpen ? "site-nav-open" : ""}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <a
                className={activeSection === item.id ? "active" : ""}
                href={`#${item.id}`}
                key={item.id}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </>
      )}
      <a
        className="header-resume"
        href={compact ? links.resumes.dataScience : "/resume"}
        onClick={closeMenu}
        target={compact ? "_blank" : undefined}
        rel={compact ? "noopener noreferrer" : undefined}
      >
        {compact ? "Open PDF" : "Resume"}
      </a>
    </header>
  );
}
