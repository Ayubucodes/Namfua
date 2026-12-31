import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { impactStats, upcomingEvent, values, team, bannerMessage } from "../data/features";
import { brand } from "../lib/brand";

/* ───────── Announcement bar (scrolling marquee, dismissible) ───────── */
export function AnnouncementBar() {
  const [open, setOpen] = useState(() => sessionStorage.getItem("namfua_banner") !== "off");
  if (!open) return null;
  const close = () => { sessionStorage.setItem("namfua_banner", "off"); setOpen(false); };
  const items = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="announce" role="region" aria-label="Announcement">
      <div className="announce-marquee" aria-hidden="true">
        <div className="announce-track">
          {items.map((i) => <span key={i}>{brand(bannerMessage)} <i>✦</i></span>)}
        </div>
      </div>
      <span className="sr-only">{brand(bannerMessage)}</span>
      <a className="announce-cta" href="/contact?topic=partner">Get involved</a>
      <button className="announce-x" onClick={close} aria-label="Dismiss announcement">×</button>
    </div>
  );
}

/* ───────── Animated counter ───────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) { setN(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

export function ImpactStats({ title = "Our impact in numbers" }: { title?: string }) {
  return (
    <section className="impact" aria-label={title}>
      <div className="container impact-grid">
        {impactStats.map((s, i) => (
          <div className="impact-item reveal" key={s.label} style={{ transitionDelay: `${i * 80}ms` }}>
            <strong><Counter to={s.value} suffix={s.suffix} /></strong>
            <span>{brand(s.label)}</span>
            <small>{brand(s.note)}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Event countdown ───────── */
function useCountdown(target: string) {
  const end = new Date(target).getTime();
  const [left, setLeft] = useState(() => end - Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setLeft(end - Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [end]);
  const s = Math.max(0, Math.floor(left / 1000));
  return { over: left <= 0, d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function UpcomingEvent() {
  const e = upcomingEvent;
  const c = useCountdown(e.date);
  const when = new Date(e.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const cells: [number, string][] = [[c.d, "Days"], [c.h, "Hours"], [c.m, "Minutes"], [c.s, "Seconds"]];
  return (
    <section className="section event" id="event">
      <div className="container">
        <div className="event-card reveal" style={{ backgroundImage: "linear-gradient(90deg, rgba(8,50,8,.62) 0%, rgba(8,50,8,.32) 55%, rgba(8,50,8,.08) 100%), url(/images/namfua/group-5.jpg)" }}>
          <div className="event-text">
            <span className="eyebrow eyebrow-yellow">{e.eyebrow}</span>
            <h2>{brand(e.title)}</h2>
            <p>{brand(e.text)}</p>
            <p className="event-when"><b>{when}</b> · {brand(e.place)}</p>
            <div className="event-actions">
              <Button variant="yellow" href="/contact?topic=partner">Sponsor the day</Button>
              <Button variant="link" href="/contact?topic=volunteer">Volunteer</Button>
            </div>
          </div>
          <div className="countdown" role="timer" aria-label="Time until the event">
            {c.over ? <p className="countdown-over">The event is here. Thank you for being part of it.</p> : cells.map(([v, l]) => (
              <div key={l}><strong>{String(v).padStart(2, "0")}</strong><span>{l}</span></div>
            ))}
          </div>
        </div>
        <div className="tagstrip reveal" aria-label="What to expect">
          {e.tags.map((t) => <span key={t}>{brand(t)}</span>)}
        </div>
      </div>
    </section>
  );
}

/* ───────── About page extras ───────── */
export function Values() {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-head reveal">
          <span className="eyebrow">Our values</span>
          <h2>What guides every decision</h2>
          <p>Six commitments we hold ourselves to, in every village and every partnership.</p>
        </div>
        <div className="values-grid">
          {values.map((v, i) => (
            <article className="value reveal" key={v.title} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <span className="tag">{v.tag}</span>
              <h3>{brand(v.title)}</h3>
              <p>{brand(v.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section className="section section-cream">
      <div className="container">
        <div className="sec-head reveal">
          <span className="eyebrow">The people</span>
          <h2>Meet the team</h2>
          <p>The women and men who keep <em>NOT</em> moving every day.</p>
        </div>
        <div className="team-grid">
          {team.map((m, i) => (
            <article className="member reveal" key={m.name} style={{ transitionDelay: `${i * 80}ms` }}>
              {m.image ? <img src={m.image} alt={m.name} loading="lazy" /> : <span className="member-ph" aria-hidden="true">{m.name[0]}</span>}
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </article>
          ))}
        </div>
        <div className="center reveal"><Button variant="green" href="/contact">Work with us</Button></div>
      </div>
    </section>
  );
}
