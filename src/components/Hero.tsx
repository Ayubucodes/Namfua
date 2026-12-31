import { useEffect, useState } from "react";
import { type CardIcon } from "../data/slides";
import { useSiteContent } from "../hooks/useSiteContent";
import Button from "./Button";
import { brand } from "../lib/brand";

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

const ORB_CHIPS: { label: string; icon: CardIcon; color: string }[] = [
  { label: "Women", icon: "users", color: "#228b22" },
  { label: "Youth", icon: "book", color: "#e0a800" },
  { label: "Children", icon: "heart", color: "#ef5b5b" },
];

export default function Hero() {
  const { slides } = useSiteContent();
  const [index, setIndex] = useState(0);
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setFocus((f) => (f + 1) % ORB_CHIPS.length), 2400);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      SLIDE_MS
    );
    return () => window.clearInterval(t);
  }, [index, slides.length]);

  const slide = slides[index % slides.length];

  return (
    <section className="hero" id="journey">
      {/* Background images: crossfade, full picture uncropped */}
      <div className="hero-bg" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`hero-bg-slide ${i === index ? "is-active" : ""}`}
            style={{ background: s.fallback }}
          >
            {/* blurred copy fills the sides; the sharp picture is shown whole in front */}
            <div className="hero-bg-blur" style={{ backgroundImage: `url(${s.image})` }} />
            <div className="hero-bg-frame">
              <img className="hero-bg-img" src={s.image} alt="" />
            </div>
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      {/* Impact orb (right): rotating motto ring, pulsing rings, orbiting chips */}
      <div className="hero-orb" aria-hidden="true">
        <span className="orb-pulse orb-pulse-1" />
        <span className="orb-pulse orb-pulse-2" />
        <span className="orb-pulse orb-pulse-3" />
        <svg className="orb-ring" viewBox="0 0 300 300">
          <defs>
            <path id="orbPath" d="M150,150 m-122,0 a122,122 0 1,1 244,0 a122,122 0 1,1 -244,0" />
          </defs>
          <text>
            <textPath href="#orbPath">DEVELOPMENT IS OUR VOICE ✦ <tspan fontStyle="italic">NOT</tspan> ✦ WOMEN ✦ YOUTH ✦ CHILDREN ✦</textPath>
          </text>
        </svg>
        <div className="orb-core">
          <img src="/images/logo.png" alt="" />
        </div>
        <div className="orb-word" key={focus} style={{ background: ORB_CHIPS[focus].color }}>
          {ORB_CHIPS[focus].label}
        </div>
        <div className="orb-orbit">
          {ORB_CHIPS.map((c, i) => (
            <span className="orb-chip-pos" key={c.label} style={{ ["--a" as string]: `${i * 120}deg` }}>
              <span className={`orb-chip ${i === focus ? "is-active" : ""}`}>
                <span className="orb-chip-icon" style={{ background: c.color }}><Icon name={c.icon} /></span>
                {c.label}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Big and small words (left) */}
      <div className="hero-content" key={`text-${slide.id}`}>
        <h1 className="hero-title">
          <span className="hero-line hero-line-1">
            <span>{brand(slide.line1)}</span>
          </span>
          <span className="hero-line hero-line-2">
            <span>{brand(slide.line2)}</span>
          </span>
        </h1>
        <p className="hero-text">{brand(slide.text)}</p>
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
