import Hero from "../components/sections/Hero";
import { House, Building2, Hammer } from "lucide-react";
import "../styles/pages.css";

const highlights = [
  { icon: House, title: "Residential Construction" },
  { icon: Building2, title: "Our Own Projects" },
  { icon: Hammer, title: "Build With Us" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="home-quick-services">
        <div className="page-container home-quick-inner">
          <div>
            <p className="page-eyebrow">WHAT WE DO</p>
            <h2>Building with purpose.<br/><em>Built around you.</em></h2>
          </div>
          <div className="home-quick-list">
            {highlights.map(({icon:Icon,title}) => (
              <div className="home-quick-item" key={title}><Icon size={22} strokeWidth={1.5}/><span>{title}</span></div>
            ))}
            <a className="home-quick-link" href="/services">View our services</a>
          </div>
        </div>
      </section>
      <section className="home-cta home-cta-compact"><div className="page-container"><p className="page-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Have a plot?<br/><em>Let’s build your vision.</em></h2><a className="page-button" href="/contact">Start a conversation</a></div></section>
    </>
  );
}
