import { describe, expect, it } from "vitest";

import { initializeAnalytics, isValidMeasurementId, trackEvent } from "@/lib/analytics";

describe("Google Analytics configuration", () => {
  it("does not load analytics without a valid measurement ID", () => {
    expect(isValidMeasurementId("")).toBe(false);
    expect(initializeAnalytics("")).toBe(false);
    expect(document.getElementById("ga4-script")).toBeNull();
  });

  it("loads one analytics script and records enquiry events when configured", () => {
    expect(initializeAnalytics("G-TEST12345")).toBe(true);
    expect(initializeAnalytics("G-TEST12345")).toBe(true);
    expect(document.querySelectorAll("#ga4-script")).toHaveLength(1);

    trackEvent("email_enquiry_click", { button_location: "contact_section" });
    expect(window.dataLayer?.at(-1)).toEqual([
      "event",
      "email_enquiry_click",
      { button_location: "contact_section" },
    ]);
  });
});
