import { ArrowUpRight } from "lucide-react";
import "../../styles/sections/Projects.css";

export default function Projects() {
 return <section className="projects section-pad" id="projects">
  <div className="container projects-inner">
   <div className="section-kicker"><span>03</span> OUR WORK</div>
   <div className="projects-heading"><h2>Made to feel like<br/><em>home.</em></h2><p>Our residential work reflects a practical approach to building—considered layouts, solid execution, and details that make everyday living better.</p></div>
   <div className="projects-feature"><div className="projects-feature-mark">AC<span>.</span></div><div><span className="project-label">RESIDENTIAL PORTFOLIO</span><h3>Our project gallery<br/>is taking shape.</h3><p>We’re preparing a showcase of completed homes. Until then, talk to us about our experience and current construction work.</p><a href="#contact" className="text-link">Ask about our projects <ArrowUpRight size={17}/></a></div></div>
  </div>
 </section>;
}