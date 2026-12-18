import { MessageCircle } from "lucide-react";

import { trackEnquiry } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/enquiryLinks";

const icon = <MessageCircle aria-hidden="true" strokeWidth={1.5} />;

export function FloatingWhatsApp() {
  if (!whatsappUrl) {
    return (
      <button
        className="floating-whatsapp"
        type="button"
        disabled
        aria-label="WhatsApp number awaiting confirmation"
        title="WhatsApp number awaiting confirmation"
      >
        {icon}
      </button>
    );
  }

  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Sagara Villa Group on WhatsApp"
      title="Chat on WhatsApp"
      onClick={() => trackEnquiry("whatsapp", "floating_button")}
    >
      {icon}
    </a>
  );
}
