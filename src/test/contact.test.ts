import { describe, expect, it } from "vitest";

import { buildMailtoUrl, buildWhatsAppUrl, getExternalHttpUrl } from "@/lib/contact";
import { whatsappUrl } from "@/lib/enquiryLinks";

describe("Contact links", () => {
  it("normalizes a WhatsApp number and prefills the enquiry", () => {
    expect(buildWhatsAppUrl("+62 812-3456-7890", "Hello Sagara")).toBe(
      "https://wa.me/6281234567890?text=Hello%20Sagara",
    );
  });

  it("does not create a WhatsApp link without a real number", () => {
    expect(buildWhatsAppUrl("", "Hello Sagara")).toBeNull();
    expect(buildWhatsAppUrl("YOUR_NUMBER", "Hello Sagara")).toBeNull();
  });

  it("uses the client-supplied WhatsApp number for enquiries", () => {
    expect(whatsappUrl).toContain("https://wa.me/6285190201653?text=");
  });

  it("creates the configured email enquiry link", () => {
    expect(buildMailtoUrl("info@sagaravillagroup.com", "Villa enquiry")).toBe(
      "mailto:info@sagaravillagroup.com?subject=Villa%20enquiry",
    );
  });

  it("accepts only web URLs for the exact map pin", () => {
    expect(getExternalHttpUrl("https://maps.google.com/?q=example")).toBe(
      "https://maps.google.com/?q=example",
    );
    expect(getExternalHttpUrl("Gili Trawangan")).toBeNull();
  });
});
