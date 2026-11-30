// Fill these in once and every button on the site updates.
// whatsapp / phone: full number with country code, digits only. Example: "923001234567"
// email: example "info@abdulandco.pk"
export const CONTACT = {
  whatsapp: "",
  phone: "",
  email: "",
};

const enc = encodeURIComponent;
const subject = "Construction Project Inquiry";
const body = "Hello Abdul & Co Construction,\n\nI would like to discuss a project.\n\nProject details:\n";

export const emailHref = `mailto:${CONTACT.email}?subject=${enc(subject)}&body=${enc(body)}`;
export const whatsappHref = CONTACT.whatsapp
  ? `https://wa.me/${CONTACT.whatsapp}?text=${enc("Hello Abdul & Co Construction, I would like to discuss a project.")}`
  : "";
export const phoneHref = CONTACT.phone ? `tel:+${CONTACT.phone}` : "";
