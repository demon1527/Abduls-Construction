import { MessageCircle } from "lucide-react";
import { whatsappHref } from "../../config";
import "../../styles/components/WhatsAppButton.css";

// Only shows once a WhatsApp number is set in src/config.js
export default function WhatsAppButton() {
  if (!whatsappHref) return null;
  return (
    <a className="whatsapp-float" href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
      <MessageCircle size={26} />
    </a>
  );
}
