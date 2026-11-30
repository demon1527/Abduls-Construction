import "../styles/pages.css";
import { MapPin, Mail, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { CONTACT, emailHref, whatsappHref, phoneHref } from "../config";

export default function ContactPage() {
  return (
    <>
      <section className="inner-hero contact-hero">
        <div className="page-container">
          <p className="page-eyebrow">GET IN TOUCH · 04</p>
          <h1>Let’s build<br /><em>something lasting.</em></h1>
          <p>Tell us about your plot, plans, or the home you have in mind. We’d love to start with a conversation.</p>
        </div>
      </section>
      <section className="contact-page-content page-section">
        <div className="page-container contact-page-grid">
          <div className="contact-info">
            <p className="page-eyebrow">CONTACT DETAILS</p>
            <h2>We’re here<br /><em>to talk it through.</em></h2>
            <div className="contact-detail">
              <MapPin size={20} />
              <div><strong>Our location</strong><p>Bahria Town Phase 8<br />Rawalpindi, Pakistan</p></div>
            </div>
            <div className="contact-detail">
              <Mail size={20} />
              <div>
                <strong>Email us</strong>
                <p>{CONTACT.email || "Reach out for project enquiries and information."}</p>
                <a href={emailHref}>Send an email <ArrowUpRight size={15} /></a>
              </div>
            </div>
            {phoneHref && (
              <div className="contact-detail">
                <Phone size={20} />
                <div><strong>Call us</strong><p>+{CONTACT.phone}</p><a href={phoneHref}>Call now <ArrowUpRight size={15} /></a></div>
              </div>
            )}
          </div>
          <div className="contact-form-panel">
            <p className="page-eyebrow">YOUR PROJECT</p>
            <h3>What are you planning?</h3>
            <p className="contact-form-note">Message us with your plot size, location and what you have in mind. We’ll get back to you to talk through the next steps.</p>
            <div className="contact-actions">
              {whatsappHref && <a className="page-button contact-whatsapp-button" href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>}
              <a className="page-button contact-email-button" href={emailHref}>Send project enquiry <ArrowUpRight size={17} /></a>
            </div>
            <div className="contact-form-bottom"><span>RESIDENTIAL CONSTRUCTION</span><span>RAWALPINDI · PAKISTAN</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
