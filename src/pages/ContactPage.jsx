import { useState } from "react";
import { MapPin, ArrowUpRight, Building2, Clock3, Mail } from "lucide-react";
import "../styles/pages.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="inner-hero contact-hero">
        <div className="page-container contact-hero-content">
          <p className="page-eyebrow">LET’S TALK ABOUT YOUR PROJECT</p>
          <h1>Have a project<br /><em>in mind?</em></h1>
          <p>Tell us what you’re planning. Whether it’s a new home or a renovation, every great build starts with a conversation.</p>
        </div>
      </section>

      <section className="contact-page-content page-section">
        <div className="page-container contact-page-grid">
          <div className="contact-info">
            <p className="page-eyebrow">START A PROJECT</p>
            <h2>Let’s make your<br /><em>vision a reality.</em></h2>
            <p className="contact-intro-copy">Share a little about what you have in mind. We’ll use the details to understand your project and the best way to move forward.</p>

            <div className="contact-detail">
              <MapPin size={20} />
              <div><strong>Our location</strong><p>Bahria Town Phase 8<br />Rawalpindi, Pakistan</p></div>
            </div>
            <div className="contact-detail">
              <Building2 size={20} />
              <div><strong>What we do</strong><p>Residential construction, renovation, and building projects.</p></div>
            </div>
            <div className="contact-detail">
              <Clock3 size={20} />
              <div><strong>Every project starts somewhere</strong><p>Give us an overview, even if your plans are still taking shape.</p></div>
            </div>
            <div className="contact-side-note"><span>ABDUL’S CONSTRUCTION</span><span>BUILT WITH CARE. BUILT TO LAST.</span></div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <p className="page-eyebrow">PROJECT INQUIRY</p>
              <h3>Tell us about<br /><em>your project.</em></h3>
              <p>Fill in the details below to get started.</p>
            </div>

            <form className="project-inquiry-form" onSubmit={handleSubmit}>
              <div className="contact-field-row">
                <label>Full Name <span>*</span><input name="name" type="text" placeholder="Your name" required /></label>
                <label>Email Address <span>*</span><input name="email" type="email" placeholder="you@example.com" required /></label>
              </div>
              <div className="contact-field-row">
                <label>Service Required <span>*</span>
                  <select name="service" defaultValue="" required>
                    <option value="" disabled>Select a service</option>
                    <option>New Home Construction</option>
                    <option>Home Renovation</option>
                    <option>Building & Planning</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Estimated Budget <small>(Optional)</small><input name="budget" type="text" placeholder="e.g. Approx. PKR 1 crore" /></label>
              </div>
              <label>Preferred Timeline <small>(Optional)</small>
                <select name="timeline" defaultValue="">
                  <option value="">Select your timeline</option>
                  <option>As soon as possible</option>
                  <option>Within 1–3 months</option>
                  <option>Within 3–6 months</option>
                  <option>Just exploring ideas</option>
                </select>
              </label>
              <label>Project Details <span>*</span><textarea name="details" rows="5" placeholder="Tell us about your plot, plans, requirements..." required /></label>
              <button className="contact-submit-button" type="submit">SUBMIT PROJECT REQUEST <ArrowUpRight size={17} /></button>
              {submitted && <p className="contact-form-status" role="status">Thanks for sharing your project details. The form is currently a preview and isn’t connected to an inbox yet.</p>}
              <p className="contact-form-disclaimer">Your enquiry form is being prepared. Submissions are not sent or stored yet.</p>
            </form>
            <div className="contact-form-bottom"><span>RESIDENTIAL CONSTRUCTION</span><span>RAWALPINDI · PAKISTAN</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
