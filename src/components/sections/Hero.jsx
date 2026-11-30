import { ArrowUpRight } from "lucide-react";
import "../../styles/sections/Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <img className="hero-emblem" src="/logo/logo-icon.png" alt="" aria-hidden="true" />
      <div className="hero-content page-container">
        <div className="hero-eyebrow"><span className="hero-line"></span>RESIDENTIAL CONSTRUCTION · RAWALPINDI</div>
        <h1>Building Homes.<br /><span>Creating Legacies.</span></h1>
        <p className="hero-description">A decade of experience. A commitment to quality.<br className="desktop-break" /> Building homes designed to stand the test of time.</p>
        <div className="hero-buttons">
          <a href="/projects" className="hero-btn-primary">Explore Our Projects <ArrowUpRight size={17} /></a>
          <a href="/contact" className="hero-btn-secondary">Start Your Project</a>
        </div>
      </div>
      <div className="hero-bottom page-container">
        <div className="hero-experience"><strong>10+</strong><span>YEARS OF EXPERIENCE</span></div>
        <div className="hero-location"><span>BAHRIA TOWN PHASE 8</span><span>RAWALPINDI, PAKISTAN</span></div>
      </div>
    </section>
  );
}
