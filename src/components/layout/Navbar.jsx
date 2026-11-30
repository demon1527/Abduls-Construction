import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../../styles/components/Navbar.css";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = window.location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="navbar-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <a href="/" className="navbar-logo" aria-label="Abdul & Co Construction" onClick={() => setMenuOpen(false)}>
          <img src="/logo/logo-icon.png" alt="" />
          <span className="navbar-wordmark"><strong>ABDUL &amp; CO</strong><small>CONSTRUCTION</small></span>
        </a>
        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => <a key={link.name} href={link.href} className={current === link.href ? "active" : ""}>{link.name}</a>)}
        </nav>
        <a href="/contact" className="navbar-contact"><span className="cta-long">Start a Project</span><span className="cta-short">Contact</span><ArrowUpRight size={18} /></a>
        <nav className={`navbar-mobile-menu ${menuOpen ? "active" : ""}`} aria-label="Mobile navigation">
          {navLinks.map((link, index) => <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{link.name}<ArrowUpRight size={16} /></a>)}
        </nav>
      </div>
    </header>
  );
}
