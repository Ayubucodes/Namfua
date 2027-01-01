import { useEffect, useState } from "react";
import { donation } from "../data/content";

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="2" />
    <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard unavailable: ignore */
    }
    setCopied(value);
    window.setTimeout(() => setCopied(null), 1600);
  };
  return { copied, copy };
}

function Field({ label, value, big = false, copied, onCopy }: { label: string; value: string; big?: boolean; copied: boolean; onCopy: () => void }) {
  return (
    <div className="don-field">
      <div className="don-field-text">
        <small>{label}</small>
        <strong className={big ? "don-big" : ""}>{value}</strong>
      </div>
      <button type="button" className={`don-icon ${copied ? "is-done" : ""}`} onClick={onCopy} aria-label={`Copy ${label}`}>
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </div>
  );
}

type Tab = "lipa" | "bank";

/** Opens whenever the URL hash is #donate (every "Donate" button links there). */
export default function DonateModal() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("lipa");

  const close = () => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpen(false);
  };

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === "#donate");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const { copied, copy } = useCopy();
  if (!open) return null;
  const d = donation;
  const main = tab === "lipa" ? d.lipaNumber : d.accountNumber;
  return (
    <div className="don-overlay" onClick={close} role="dialog" aria-modal="true" aria-label="Donate to Namfua">
      <div className={`don-modal ${tab === "lipa" ? "don-modal-wide" : ""}`} onClick={(e) => e.stopPropagation()}>
        <button className="don-close" onClick={close} aria-label="Close">×</button>

        <h2>Donate</h2>
        <p className="don-sub">Every gift supports women, youth and children. Development is our voice.</p>

        <div className="don-box">
          <div className="don-methods" role="tablist">
            <button role="tab" aria-selected={tab === "lipa"} className={tab === "lipa" ? "is-on" : ""} onClick={() => setTab("lipa")}>
              <i aria-hidden="true" /> Lipa Namba
            </button>
            <button role="tab" aria-selected={tab === "bank"} className={tab === "bank" ? "is-on" : ""} onClick={() => setTab("bank")}>
              <i aria-hidden="true" /> Bank transfer
            </button>
          </div>

          <div className="don-content" key={tab}>
            {tab === "lipa" ? (
              <>
                <a className="don-poster" href={d.posterImage} target="_blank" rel="noreferrer" title="Open full size">
                  <img src={d.posterImage} alt={`Lipa kwa simu poster with QR code, number ${d.lipaNumber}, ${d.lipaName}`} />
                </a>
                <div className="don-fields">
                  <Field label="Lipa Namba" value={d.lipaNumber} big copied={copied === d.lipaNumber} onCopy={() => copy(d.lipaNumber)} />
                  <Field label="Business name" value={d.lipaName} copied={copied === d.lipaName} onCopy={() => copy(d.lipaName)} />
                  <p className="don-hint">Scan the QR with your mobile money app, or choose Lipa and enter the number.</p>
                </div>
              </>
            ) : (
              <div className="don-fields don-fields-wide">
                <Field label={d.bankName} value={d.accountNumber} big copied={copied === d.accountNumber} onCopy={() => copy(d.accountNumber)} />
                <Field label="Account name" value={d.accountName} copied={copied === d.accountName} onCopy={() => copy(d.accountName)} />
                <p className="don-hint">Please use "Donation" as your payment reference.</p>
              </div>
            )}
          </div>
        </div>

        <button type="button" className="btn btn-green don-cta" onClick={() => copy(main)}>
          <span>{copied === main ? "Copied!" : tab === "lipa" ? "Copy Lipa Namba" : "Copy account number"}</span>
          <span className="btn-arrow">{copied === main ? <CheckIcon /> : <CopyIcon />}</span>
        </button>
      </div>
    </div>
  );
}
