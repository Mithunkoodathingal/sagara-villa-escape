import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/BrandLogo";
import { ContactSection } from "@/components/ContactSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HeroSlider } from "@/components/HeroSlider";
import { siteConfig } from "@/config/siteConfig";
import { initializeAnalytics } from "@/lib/analytics";
import { getExternalHttpUrl } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => {
    const canonicalUrl = getExternalHttpUrl(siteConfig.seo.canonicalUrl);

    return {
      meta: [
        { title: siteConfig.seo.title },
        { name: "description", content: siteConfig.seo.description },
        { property: "og:title", content: siteConfig.seo.title },
        { property: "og:description", content: siteConfig.seo.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(canonicalUrl ? [{ property: "og:url", content: canonicalUrl }] : []),
      ],
      links: canonicalUrl ? [{ rel: "canonical", href: canonicalUrl }] : [],
    };
  },
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    initializeAnalytics(siteConfig.analytics.measurementId);
    const loadingTimer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(loadingTimer);
  }, []);

  useEffect(() => {
    if (loading) return;

    const headerTimer = window.setTimeout(() => setHeaderVisible(false), 5000);
    return () => window.clearTimeout(headerTimer);
  }, [loading]);

  return (
    <div className="page-shell" data-testid={loading ? "site-loading" : "site-ready"}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
        className={`site-header${headerVisible ? "" : " is-hidden"}`}
        aria-hidden={!headerVisible}
        data-testid="site-header"
      >
        <Link
          to="/"
          aria-label="Sagara Villa Group home"
          tabIndex={headerVisible ? 0 : -1}
          onClick={() => setHeaderVisible(true)}
        >
          <BrandLogo className="brand-logo" />
        </Link>
      </header>
      <main id="main-content">
        <HeroSlider />
        <ContactSection />
      </main>
      {siteConfig.legal.footerText ? (
        <footer className="legal-footer">{siteConfig.legal.footerText}</footer>
      ) : null}
      <FloatingWhatsApp />
      {loading ? (
        <div className="loading-screen" role="status" aria-label="Loading Sagara Villa Group">
          <div className="loading-inner">
            <BrandLogo className="loading-logo" />
            <span className="loading-line" aria-hidden="true" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
