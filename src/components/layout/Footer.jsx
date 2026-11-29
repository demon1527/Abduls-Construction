import "../../styles/components/Footer.css";
const services = ["Residential Construction", "Our Own Projects", "Build With Us"];
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <a href="/" className="footer-logo"><img src="/logo/logo.png" alt="Abdul's Construction" /></a>
          <p>Building homes with care, experience, and a commitment to quality that lasts.</p>
        </div>
        <div className="footer-column"><h4>OUR SERVICES</h4>{services.map((service) => <a href="/services" key={service}>{service}</a>)}</div>
      </div>
      <div className="footer-bottom container"><span>© {new Date().getFullYear()} Abdul’s Construction. All rights reserved.</span></div>
    </footer>
  );
}
