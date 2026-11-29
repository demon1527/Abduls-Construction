import { ArrowUpRight } from "lucide-react";
import "../../styles/sections/Overview.css";

export default function Overview() {
  return (
    <section className="overview section-pad" id="about">
      <div className="container overview-grid">
        <div className="section-kicker"><span>01</span> WHO WE ARE</div>
        <div className="overview-copy">
          <h2>Built on experience.<br /><em>Driven by trust.</em></h2>
          <p>For over a decade, Abdul’s Construction has been bringing homes to life in Bahria Town and the wider Rawalpindi area. From our own residential projects to homes built for clients, we focus on thoughtful planning, dependable workmanship, and lasting value.</p>
          <a className="text-link" href="#services">Discover what we do <ArrowUpRight size={17}/></a>
        </div>
        <div className="overview-stats">
          <div><strong>10<span>+</span></strong><small>YEARS OF EXPERIENCE</small></div>
          <div><strong>15<span>+</span></strong><small>HOMES BUILT & SOLD</small></div>
          <div><strong>01</strong><small>COMMITMENT — QUALITY</small></div>
        </div>
      </div>
    </section>
  );
}