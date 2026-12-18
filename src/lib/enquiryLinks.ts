import { siteConfig } from "@/config/siteConfig";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

export const whatsappUrl = buildWhatsAppUrl(
  siteConfig.contact.whatsappNumber,
  siteConfig.contact.whatsappMessage,
);

export const emailUrl = buildMailtoUrl(siteConfig.contact.email, siteConfig.contact.emailSubject);
