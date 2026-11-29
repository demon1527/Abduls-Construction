import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../../styles/components/Navbar.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Process", href: "#process" },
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
      <div className="navbar-inner">
        <a
          href="#home"
          className="navbar-logo"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/logo/logo.png" alt="Abdul's Construction" />
        </a>

        <nav className="navbar-desktop-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </nav>

        <a href="#contact" className="navbar-contact">
          <span>Start a Project</span>
          <ArrowUpRight size={18} />
        </a>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`navbar-mobile-menu ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              <span>0{index + 1}</span>
              {link.name}
              <ArrowUpRight size={16} />
            </a>
          ))}

          <a
            className="mobile-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Start a Project <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {menuOpen && (
        <button
          className="navbar-dismiss"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        />
      )}
    </header>
  );
}