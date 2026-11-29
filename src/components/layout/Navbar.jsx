import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../../styles/components/Navbar.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <button
          className={`navbar-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
          <span>{menuOpen ? "CLOSE" : "MENU"}</span>
        </button>

        <a href="#home" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <img src="/logo/logo.png" alt="Abdul's Construction" />
        </a>

        <a href="#contact" className="navbar-contact">
          <span>LET'S TALK</span>
          <ArrowUpRight size={18} />
        </a>

        <div className={`navbar-menu-panel ${menuOpen ? "active" : ""}`}>
          <span className="menu-panel-label">NAVIGATION</span>
          <nav className="navbar-menu-links">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{ "--menu-index": index }}
              >
                <span className="menu-link-number">0{index + 1}</span>
                <span className="menu-link-name">{link.name}</span>
                <ArrowUpRight size={17} className="menu-link-arrow" />
              </a>
            ))}
          </nav>
          <div className="menu-panel-location">BAHRIA TOWN PHASE 8 · RAWALPINDI</div>
        </div>
      </div>
      {menuOpen && <button className="navbar-menu-dismiss" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
    </header>
  );
}