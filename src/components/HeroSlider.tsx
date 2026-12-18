import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { siteConfig } from "@/config/siteConfig";
import { getExternalHttpUrl } from "@/lib/contact";

const slides = siteConfig.hero.slides;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const mapsUrl = getExternalHttpUrl(siteConfig.location.googleMapsUrl);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => setPlaying(!motionPreference.matches);

    updatePlayback();
    motionPreference.addEventListener("change", updatePlayback);
    return () => motionPreference.removeEventListener("change", updatePlayback);
  }, []);

  useEffect(() => {
    if (!playing) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, siteConfig.hero.intervalMs);

    return () => window.clearInterval(timer);
  }, [playing]);

  const showSlide = useCallback((requestedIndex: number) => {
    setActiveIndex((requestedIndex + slides.length) % slides.length);
    setPlaying(false);
  }, []);

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;

    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;

    const distance = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) >= 45) {
      showSlide(activeIndex + (distance < 0 ? 1 : -1));
    }
  };

  const location = mapsUrl ? (
    <a
      className="hero-location hero-location-link"
      href={mapsUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`View ${siteConfig.location.label} on Google Maps`}
    >
      {siteConfig.location.label}
    </a>
  ) : (
    <p className="hero-location">{siteConfig.location.label}</p>
  );

  return (
    <section
      className="hero-slider"
      aria-label="Sagara villa photographs"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStartX.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          showSlide(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="hero-slides" aria-live="off">
        {slides.map((slide, index) => (
          <div
            className={`hero-slide${index === activeIndex ? " is-active" : ""}`}
            key={slide.url}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={index !== activeIndex}
            data-slide={index + 1}
          >
            <img
              className="hero-image"
              src={slide.url}
              width={slide.width}
              height={slide.height}
              alt={slide.alt}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
            />
          </div>
        ))}
      </div>
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-content">
        <h1 className="hero-title">
          <span>Own your dream</span>
          <em>island villa.</em>
        </h1>
        {location}
      </div>
      <div className="slider-controls" aria-label="Slideshow controls">
        <div className="slider-dots">
          {slides.map((slide, index) => (
            <button
              className={`slider-dot${index === activeIndex ? " is-active" : ""}`}
              key={slide.url}
              type="button"
              aria-label={`Show villa photo ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <button
          className="slider-playback"
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          title={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying((current) => !current)}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
