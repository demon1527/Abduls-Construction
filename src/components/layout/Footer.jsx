import "../../styles/components/Footer.css";
const services = ["Residential Construction", "Our Own Projects", "Build With Us"];
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <a href="/" className="footer-logo"><img src="/logo/logo.png" alt="Arcline Associates" /></a>
          <p>Where Vision Takes Shape. Building homes with care, experience, and a commitment to lasting quality.</p>
        </div>
        <div className="footer-column"><h4>OUR SERVICES</h4>{services.map((service) => <a href="/services" key={service}>{service}</a>)}</div>
      </div>
      <div className="footer-bottom container"><span>© {new Date().getFullYear()} Arcline Associates. All rights reserved.</span></div>
    </footer>
  );
}
