import { useState, type FormEvent } from "react";
import PageBanner from "../components/PageBanner";
import { contactInfo, socials, sponsorTiers } from "../data/features";

const TOPICS = [
  { id: "general", label: "General question" },
  { id: "partner", label: "Become a partner / sponsor" },
  { id: "volunteer", label: "Volunteer" },
  { id: "feedback", label: "Feedback" },
] as const;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`socials ${className}`}>
      {socials.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={`Namfua on ${s.name}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
        </a>
      ))}
    </div>
  );
}

export default function Contact() {
  const initial = new URLSearchParams(window.location.search).get("topic");
  const [topic, setTopic] = useState<string>(TOPICS.some((t) => t.id === initial) ? (initial as string) : "general");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const label = TOPICS.find((t) => t.id === topic)!.label;
    const lines = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("phone") ? `Phone: ${f.get("phone")}` : "",
      f.get("org") ? `Organisation: ${f.get("org")}` : "",
      f.get("tier") ? `Interested in: ${f.get("tier")}` : "",
      "",
      String(f.get("message") || ""),
    ].filter((l, i) => l || i === 5);
    window.location.href = `mailto:${contactInfo.email}?subject=${encodeURIComponent(`${label} (website)`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setDone(true);
  };

  return (
    <>
      <PageBanner eyebrow="Contact" title="Get in touch" text="Questions, partnerships, volunteering or feedback: we would love to hear from you." image="/images/namfua/group-3.jpg" crumbs={[{ label: "Contact" }]} />
      <section className="section">
        <div className="container contact">
          <aside className="contact-info reveal">
            <h2>Talk to Namfua</h2>
            <ul>
              <li><b>Phone / WhatsApp</b><a href={contactInfo.phoneHref}>{contactInfo.phone}</a></li>
              <li><b>Email</b><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></li>
              <li><b>Location</b><span>{contactInfo.location}</span></li>
              <li><b>Office hours</b><span>{contactInfo.hours}</span></li>
            </ul>
            <a className="btn btn-yellow" href={contactInfo.whatsapp} target="_blank" rel="noreferrer"><span>Chat on WhatsApp</span></a>
            <SocialLinks />
          </aside>

          <div className="contact-form reveal">
            <div className="filters" role="tablist" aria-label="Reason for contact">
              {TOPICS.map((t) => (
                <button key={t.id} type="button" role="tab" aria-selected={topic === t.id} className={topic === t.id ? "is-on" : ""} onClick={() => { setTopic(t.id); setDone(false); }}>{t.label}</button>
              ))}
            </div>
            {done ? (
              <p className="thanks">Thank you! Your email app should now open with your message ready to send. If it did not, write to {contactInfo.email}.</p>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="form-row">
                  <label>Full name *<input name="name" required autoComplete="name" /></label>
                  <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
                </div>
                <div className="form-row">
                  <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
                  <label>Organisation<input name="org" autoComplete="organization" /></label>
                </div>
                {topic === "partner" && (
                  <label>What kind of support are you considering?
                    <select name="tier" defaultValue={sponsorTiers[0]}>{sponsorTiers.map((t) => <option key={t}>{t}</option>)}</select>
                  </label>
                )}
                <label>Message *<textarea name="message" rows={6} required /></label>
                <button className="btn btn-green" type="submit"><span>Send message</span></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
