import { useState, type FormEvent } from "react";
import PageBanner from "../components/PageBanner";
import { contactInfo, socials, sponsorTiers } from "../data/features";

const TOPICS = [
  { id: "general", label: "General question" },
  { id: "partner", label: "Become a partner / sponsor" },
  { id: "volunteer", label: "Volunteer" },
  { id: "feedback", label: "Feedback" },
] as const;

// Web3Forms access key: emails each message to the address it was created with. Safe to be public.
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`socials ${className}`}>
      {socials.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={`NOT on ${s.name}`}>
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
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
    const subject = `${label} (website)`;
    const body = lines.join("\n");

    // Without a key, fall back to opening the visitor's email app.
    if (!FORM_KEY) {
      window.location.href = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setDone(true);
      return;
    }

    setBusy(true);
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject,
          from_name: "Namfua website",
          name: f.get("name"),
          email: f.get("email"), // used as the reply-to address
          message: body,
          botcheck: f.get("botcheck") === "on",
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!data.success) throw new Error("rejected");
      setDone(true);
    } catch {
      setError(`Your message could not be sent. Please try again or write to ${contactInfo.email}.`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageBanner eyebrow="Contact" title="Get in touch" text="Questions, partnerships, volunteering or feedback: we would love to hear from you." image="/images/namfua/children-smiling.jpg" crumbs={[{ label: "Contact" }]} />
      <section className="section">
        <div className="container contact">
          <aside className="contact-info reveal">
            <h2>Talk to <em>NOT</em></h2>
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
                <button key={t.id} type="button" role="tab" aria-selected={topic === t.id} className={topic === t.id ? "is-on" : ""} onClick={() => { setTopic(t.id); setDone(false); setError(""); }}>{t.label}</button>
              ))}
            </div>
            {done ? (
              <p className="thanks">{FORM_KEY ? "Thank you! Your message has been sent. We will reply to you by email." : `Thank you! Your email app should now open with your message ready to send. If it did not, write to ${contactInfo.email}.`}</p>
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
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
                <button className="btn btn-green" type="submit" disabled={busy}><span>{busy ? "Sending…" : "Send message"}</span></button>
                {error && <p className="sub-error" role="alert">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
