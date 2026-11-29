import { House, Building2, ClipboardList, ArrowUpRight } from "lucide-react";
import "../../styles/sections/Services.css";

const services = [
  { n:"01", icon:House, title:"Residential Construction", text:"From groundwork to finishing, we build homes with care, quality materials, and attention to the details that matter." },
  { n:"02", icon:Building2, title:"Our Own Projects", text:"We plan, construct, and bring our own residential projects to market, guided by practical design and lasting value." },
  { n:"03", icon:ClipboardList, title:"Build With Us", text:"Have a plot and a vision? Let’s talk through your requirements, scope, and the next steps for your home." },
];
export default function Services() {
 return <section className="services section-pad" id="services">
  <div className="container">
   <div className="section-heading"><div className="section-kicker"><span>02</span> WHAT WE DO</div><h2>Construction,<br/><em>with purpose.</em></h2><p>From our own developments to your dream home, every build starts with a clear plan.</p></div>
   <div className="service-grid">{services.map(({n,icon:Icon,title,text})=><article className="service-card" key={n}><div className="service-top"><span>{n}</span><Icon size={26} strokeWidth={1.4}/></div><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Discuss ${title}`}><ArrowUpRight size={18}/></a></article>)}</div>
  </div>
 </section>;
}