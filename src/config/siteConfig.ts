export const siteConfig = {
  name: "Sagara Villa Group",
  logo: {
    url: "/images/sagara-logo.png",
    width: 550,
    height: 155,
  },
  contact: {
    whatsappNumber: "+62 851-9020-1653",
    whatsappMessage:
      "Hello Sagara Villa Group, I would like more details about your island villas in Gili Trawangan.",
    email: "info@sagaravillagroup.com",
    emailSubject: "Sagara Villa Group enquiry",
  },
  location: {
    label: "Gili Trawangan, Indonesia",
    // Use only the exact client-supplied Google Maps pin URL.
    googleMapsUrl: "",
  },
  hero: {
    intervalMs: 5000,
    slides: [
      {
        url: "/images/villa-pool-courtyard.webp",
        width: 1672,
        height: 941,
        alt: "Private villa courtyard with a turquoise pool and sun loungers",
      },
      {
        url: "/images/villa-living-dining.webp",
        width: 1698,
        height: 926,
        alt: "Open-plan villa living room, dining area and kitchen",
      },
      {
        url: "/images/villa-exterior-pool.webp",
        width: 1672,
        height: 941,
        alt: "Island villa exterior opening onto a private swimming pool",
      },
      {
        url: "/images/villa-private-pool.webp",
        width: 1672,
        height: 941,
        alt: "Private pool framed by tropical palms and elegant villa doors",
      },
      {
        url: "/images/villa-bedroom.webp",
        width: 1600,
        height: 900,
        alt: "Warm island villa bedroom with timber details and woven lighting",
      },
    ],
  },
  construction: {
    status: "Currently under construction",
    expectedDelivery: "December 2027",
  },
  analytics: {
    // Add the client-approved GA4 Measurement ID, for example G-XXXXXXXXXX.
    measurementId: "",
  },
  seo: {
    // Add the final public website URL, including https://.
    canonicalUrl: "",
    title: "Sagara Villa Group | Island Villas in Gili Trawangan",
    description:
      "Own your dream island villa in Gili Trawangan, Indonesia. Currently under construction, with delivery expected in December 2027.",
  },
  legal: {
    // No legal wording is shown until the client supplies approved text.
    footerText: "",
  },
} as const;
