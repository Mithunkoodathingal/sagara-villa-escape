import { siteConfig } from "@/config/siteConfig";
import { trackEnquiry } from "@/lib/analytics";
import { emailUrl, whatsappUrl } from "@/lib/enquiryLinks";

export function ContactSection() {
  return (
    <section className="contact-section" aria-label="Construction status and contact details">
      <div className="construction-status">
        <p>{siteConfig.construction.status}</p>
        <p>Ready to be delivered in {siteConfig.construction.expectedDelivery}</p>
      </div>
      <p className="contact-prompt">
        For more details
        <br />
        Contact
      </p>
      <div className="contact-actions">
        {whatsappUrl ? (
          <a
            className="contact-button contact-button-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEnquiry("whatsapp", "contact_section")}
          >
            Via WhatsApp
          </a>
        ) : (
          <button
            className="contact-button contact-button-primary"
            type="button"
            disabled
            title="WhatsApp number awaiting confirmation"
          >
            Via WhatsApp
          </button>
        )}
        {emailUrl ? (
          <a
            className="contact-button contact-button-outline"
            href={emailUrl}
            onClick={() => trackEnquiry("email", "contact_section")}
          >
            Via Email
          </a>
        ) : (
          <button className="contact-button contact-button-outline" type="button" disabled>
            Via Email
          </button>
        )}
      </div>
    </section>
  );
}
