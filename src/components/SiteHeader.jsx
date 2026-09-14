import { useEffect, useState } from "react";
import { navItems } from "../data/profile";


export function SiteHeader({ activeSection, compact = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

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
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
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
        href={compact ? "/#contact" : "/resume"}
        onClick={closeMenu}
      >
        {compact ? "Contact" : "Resume"}
      </a>
    </header>
  );
}
