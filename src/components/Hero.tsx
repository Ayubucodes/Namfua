import { useEffect, useState } from "react";
import { slides, type CardIcon } from "../data/slides";
import Button from "./Button";

const SLIDE_MS = 7000;

function Icon({ name }: { name: CardIcon }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M4 5.5v16" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.1A8 8 0 1 1 20 12z" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
          <path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.4c2.1.7 3.5 2.6 3.5 5.6" />
        </svg>
      );
  }
}

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      SLIDE_MS
    );
    return () => window.clearInterval(t);
  }, [index]);

  const slide = slides[index];

  return (
    <section className="hero" id="journey">
      {/* Background images: crossfade + slow zoom */}
      <div className="hero-bg" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`hero-bg-slide ${i === index ? "is-active" : ""}`}
            style={{ backgroundImage: `url(${s.image}), ${s.fallback}` }}
          />
        ))}
        <div className="hero-shade" />
      </div>

      {/* Notification cards (right) */}
      <div className="hero-cards" key={`cards-${slide.id}`}>
        {slide.cards.map((c, i) => (
          <div
            key={c.title}
            className={`hero-card hero-card-${i + 1}`}
            style={{ animationDelay: `${0.5 + i * 0.18}s` }}
          >
            <span className="hero-card-icon" style={{ background: c.color }}>
              <Icon name={c.icon} />
            </span>
            <span className="hero-card-body">
              <strong>{c.title}</strong>
              <small>{c.subtitle}</small>
            </span>
            <span className="hero-card-time">{c.time}</span>
          </div>
        ))}
      </div>

      {/* Big and small words (left) */}
      <div className="hero-content" key={`text-${slide.id}`}>
        <h1 className="hero-title">
          <span className="hero-line hero-line-1">
            <span>{slide.line1}</span>
          </span>
          <span className="hero-line hero-line-2">
            <span>{slide.line2}</span>
          </span>
        </h1>
        <p className="hero-text">{slide.text}</p>
        <div className="hero-cta">
          <Button variant="glass" href="#join">Join our mission</Button>
          <Button variant="link" href="#programs">See our programs</Button>
        </div>
      </div>

      <div className="hero-dots" role="tablist" aria-label="Slides">
        {slides.map((s, i) => (
          <button
            key={`${s.id}-${i === index ? index : "x"}`}
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}`}
            className={i === index ? "is-active" : i < index ? "is-done" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
