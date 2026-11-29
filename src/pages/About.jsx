import Process from "../components/sections/Process";
import "../styles/pages.css";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <>
      <section className="inner-hero about-hero"><div className="page-container"><p className="page-eyebrow">OUR STORY · 01</p><h1>Built on experience.<br/><em>Driven by trust.</em></h1><p>We believe a home is more than a structure—it’s where life happens, and it deserves to be built right.</p></div></section>
      <section className="about-story page-section"><div className="page-container about-story-grid"><div className="about-image" /><div className="about-copy"><p className="page-eyebrow">WHO WE ARE</p><h2>Grounded in experience.<br/><em>Focused on people.</em></h2><p>Abdul’s Construction is a residential construction company working in Bahria Town and the wider Rawalpindi area. Over the years, our work has grown through our own residential projects and homes built for clients.</p><p>Our approach is simple: plan carefully, communicate clearly, and take pride in the work at every stage. We want every home we build to feel considered, dependable, and made to last.</p><a className="page-link" href="/contact">Talk to our team <ArrowUpRight size={17}/></a></div></div></section>
      <section className="about-values page-section"><div className="page-container"><p className="page-eyebrow">WHAT WE STAND FOR</p><h2>Good work is built<br/><em>on good principles.</em></h2><div className="values-grid"><article><span>01</span><h3>Quality, always</h3><p>Thoughtful execution and careful attention to details that matter.</p></article><article><span>02</span><h3>Honest communication</h3><p>Clear conversations, practical expectations, and transparency.</p></article><article><span>03</span><h3>Lasting value</h3><p>Homes designed and built with longevity and everyday living in mind.</p></article></div></div></section>
      <Process />
    </>
  );
}