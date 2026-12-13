import { useEffect, useState } from "react";

const links = [
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Experience", "#experience"],
];

function Navbar() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* storage may be unavailable */ }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <nav className="nav-inner container" aria-label="Main navigation">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span>Muhammad Nabi</span>
          <small>FULL-STACK DEVELOPER</small>
        </a>

        <ul className="nav-links">
          {links.map(([label, href]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <a href="#contact" className="btn primary nav-cta">Let's talk <span aria-hidden="true">↗</span></a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-nav">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a href="#contact" onClick={closeMenu}>Contact ↗</a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
