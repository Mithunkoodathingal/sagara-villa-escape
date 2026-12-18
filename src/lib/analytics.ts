declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isValidMeasurementId(value: string): boolean {
  return /^G-[A-Z0-9]+$/.test(value);
}

export function initializeAnalytics(measurementId: string): boolean {
  if (typeof document === "undefined" || !isValidMeasurementId(measurementId)) {
    return false;
  }

  if (document.getElementById("ga4-script")) {
    return true;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: true });

  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  return true;
}

export function trackEvent(eventName: string, parameters: Record<string, string>): void {
  if (typeof window !== "undefined") {
    window.gtag?.("event", eventName, parameters);
  }
}

export function trackEnquiry(
  channel: "whatsapp" | "email",
  buttonLocation: "contact_section" | "floating_button",
): void {
  trackEvent(`${channel}_enquiry_click`, { button_location: buttonLocation });
}
