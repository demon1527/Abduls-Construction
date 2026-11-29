import Hero from "../components/sections/Hero";
import "../styles/pages.css";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="page-cta-band home-end-band">
        <div className="page-container">
          <div>
            <p className="page-eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let’s build something lasting.</h2>
          </div>
          <a className="page-button" href="/contact">Start a project</a>
        </div>
      </section>
    </>
  );
}
