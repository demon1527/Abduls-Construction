import { ArrowDown, ArrowUpRight } from "lucide-react";
import "../../styles/sections/Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>

      <div className="hero-content container">
        <div className="hero-eyebrow">
          <span className="hero-line"></span>
          RESIDENTIAL CONSTRUCTION · RAWALPINDI
        </div>

        <h1>
          Building Homes.
          <br />
          <span>Creating Legacies.</span>
        </h1>

        <p className="hero-description">
          A decade of experience. A commitment to quality.
          <br className="desktop-break" />
          Building homes designed to stand the test of time.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-btn-primary">
            Explore Our Projects <ArrowUpRight size={17} />
          </a>

          <a href="#contact" className="hero-btn-secondary">
            Start Your Project
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-experience">
          <strong>10+</strong>
          <span>YEARS OF EXPERIENCE</span>
        </div>

        <a href="#about" className="hero-scroll">
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </a>

        <div className="hero-location">
          <span>BAHRIA TOWN PHASE 8</span>
          <span>RAWALPINDI, PAKISTAN</span>
        </div>
      </div>
    </section>
  );
}
