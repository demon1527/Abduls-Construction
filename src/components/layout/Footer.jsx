import { ArrowUpRight, MapPin } from "lucide-react";
import "../../styles/components/Footer.css";

const links = [
  ["Home", "#home"], ["About", "#about"], ["Projects", "#projects"],
  ["Services", "#services"], ["Our Process", "#process"], ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo"><img src="/logo/logo.png" alt="Abdul's Construction" /></a>
          <p>Building homes with care, experience, and a commitment to quality that lasts.</p>
          <div className="footer-location"><MapPin size={16}/><span>Bahria Town Phase 8<br/>Rawalpindi, Pakistan</span></div>
        </div>
        <div className="footer-column"><h4>EXPLORE</h4>{links.map(([name,href])=><a href={href} key={name}>{name}</a>)}</div>
        <div className="footer-column"><h4>OUR SERVICES</h4><a href="#services">Residential Construction</a><a href="#projects">Our Own Projects</a><a href="#contact">Build With Us</a></div>
        <div className="footer-cta"><span>HAVE A PROJECT IN MIND?</span><h3>Let’s build<br/><em>something together.</em></h3><a href="#contact">Start a conversation <ArrowUpRight size={17}/></a></div>
      </div>
      <div className="footer-bottom container"><span>© {new Date().getFullYear()} Abdul’s Construction. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  );
}
