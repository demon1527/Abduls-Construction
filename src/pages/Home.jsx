import Hero from "../components/sections/Hero";
import { ArrowUpRight, House, Building2, Hammer } from "lucide-react";
import "../styles/pages.css";

const serviceHighlights = [
  { icon: House, title: "Residential Construction", text: "Thoughtfully planned homes, built with dependable workmanship." },
  { icon: Building2, title: "Our Own Developments", text: "Residential projects shaped around quality, practicality, and value." },
  { icon: Hammer, title: "Build With Us", text: "A collaborative approach from the first conversation to handover." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="home-intro page-section">
        <div className="page-container intro-grid">
          <p className="page-eyebrow">A BUILDER YOU CAN TRUST · RAWALPINDI</p>
          <div>
            <h2>More than bricks.<br/><em>A place to belong.</em></h2>
            <p className="intro-body">For more than a decade, Abdul’s Construction has helped turn plans and plots into homes. We believe good construction is built on clear communication, thoughtful decisions, and work that lasts.</p>
            <a className="page-link" href="/about">Get to know us <ArrowUpRight size={17}/></a>
          </div>
          <div className="intro-photo" role="img" aria-label="Modern residential architecture" />
          <div className="intro-stat"><strong>10<span>+</span></strong><span>YEARS OF EXPERIENCE</span></div>
        </div>
      </section>
      <section className="home-services page-section">
        <div className="page-container">
          <div className="section-topline"><span>WHAT WE DO</span><a href="/services">All services <ArrowUpRight size={16}/></a></div>
          <h2>Building with purpose.<br/><em>Built around you.</em></h2>
          <div className="home-service-grid">{serviceHighlights.map(({icon:Icon,title,text},i)=><article className="home-service-card" key={title}><span className="home-service-no">0{i+1}</span><Icon size={28} strokeWidth={1.4}/><h3>{title}</h3><p>{text}</p><a href="/services" aria-label={title}><ArrowUpRight size={18}/></a></article>)}</div>
        </div>
      </section>
      <section className="home-projects page-section">
        <div className="page-container home-project-grid"><div className="project-image" /><div className="project-copy"><p className="page-eyebrow">OUR WORK</p><h2>Every project.<br/><em>A lasting impression.</em></h2><p>From our own residential projects to homes built for clients, we bring care and practical experience to every stage of construction.</p><a className="page-link" href="/projects">Explore our work <ArrowUpRight size={17}/></a></div></div>
      </section>
      <section className="home-cta page-section"><div className="page-container"><p className="page-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Have a plot?<br/><em>Let’s build your vision.</em></h2><a className="page-button" href="/contact">Start a conversation <ArrowUpRight size={17}/></a></div></section>
    </>
  );
}