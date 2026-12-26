import { useState } from "react";
import { Check, X } from "lucide-react";
import { useToast } from "./Toast";
import { FORM_ERRORS } from "../waitlistCopy";
import { EMAIL_RE } from "../../shared/waitlist";

export type EarlyAccessPurpose = "early-access" | "supporter-notify" | "founder-waitlist";

const COPY: Record<EarlyAccessPurpose, {
  title: string;
  desc: string;
  aria: string;
  cta: string;
  successTitle: string;
  successDesc: string;
  successToast: string;
  successToastDesc: string;
  source: string;
}> = {
  "early-access": {
    title: "Request early access",
    desc: "Aestra is in a limited alpha for Windows and Linux. Leave your email and I'll send you a build in the next batch. No newsletter.",
    aria: "Request early access",
    cta: "Send",
    successTitle: "You're on the list.",
    successDesc: "I'll email you a build in the next batch.",
    successToast: "You're on the list.",
    successToastDesc: "I'll email you a build in the next batch.",
    source: "early-access",
  },
  "supporter-notify": {
    title: "Supporter updates",
    desc: "Supporter isn't on sale yet. Leave your email and I'll tell you the day it opens.",
    aria: "Get notified about Supporter launch",
    cta: "Notify me",
    successTitle: "You're on the list.",
    successDesc: "I'll email you when Supporter opens.",
    successToast: "You're on the list.",
    successToastDesc: "I'll email you when Supporter opens.",
    source: "supporter-notify",
  },
  // The Founding Supporter list, from the Pricing page. Same list as the home page form had (source founder-waitlist).
  "founder-waitlist": {
    title: "Founding Supporters",
    desc: "Leave your email and I'll tell you the day Supporter opens. It doesn't hold a number for you.",
    aria: "Join the Founding Supporter waitlist",
    cta: "Join",
    successTitle: "You're on the list.",
    successDesc: "I'll email you when Supporter opens.",
    successToast: "You're on the Founding Supporter list.",
    successToastDesc: "I'll email you when Supporter opens.",
    source: "founder-waitlist",
  },
};

export const EarlyAccessModal = ({
  open,
  onClose,
  purpose = "early-access",
}: {
  open: boolean;
  onClose: () => void;
  purpose?: EarlyAccessPurpose;
}) => {
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [daw, setDaw] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const copy = COPY[purpose];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.aria}
    >
      <div className="modal-backdrop absolute inset-0 bg-[var(--color-overlay)]" onClick={onClose} />
      <div className="modal-panel relative w-full max-w-md bg-bg rounded-2xl border border-border/80 p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-md flex items-center justify-center text-muted hover:text-fg hover:bg-surface-2 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {done ? (
          <div className="text-center py-4">
            <div className="w-10 h-10 rounded-full bg-[color-mix(in_srgb,var(--color-success)_16%,transparent)] flex items-center justify-center mx-auto mb-4">
              <Check className="w-5 h-5 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-fg mb-1">{copy.successTitle}</h3>
            <p className="text-sm text-muted">{copy.successDesc}</p>
          </div>
        ) : (
          <>
            <h3 className="text-lg font-semibold text-fg mb-1">{copy.title}</h3>
            <p className="text-sm text-muted mb-6">{copy.desc}</p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!EMAIL_RE.test(email)) {
                  setError(FORM_ERRORS.email.inline);
                  toast.error(FORM_ERRORS.email.toastTitle, FORM_ERRORS.email.toastBody);
                  return;
                }
                setSubmitting(true);
                setError("");
                try {
                  const res = await fetch("/api/waitlist", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, daw, website, source: copy.source }),
                  });
                  if (res.ok) {
                    setDone(true);
                    toast.success(copy.successToast, copy.successToastDesc);
                  } else {
                    setError(FORM_ERRORS.server.inline);
                    toast.error(FORM_ERRORS.server.toastTitle, FORM_ERRORS.server.toastBody);
                  }
                } catch {
                  setError(FORM_ERRORS.network.inline);
                  toast.error(FORM_ERRORS.network.toastTitle, FORM_ERRORS.network.toastBody);
                } finally {
                  setSubmitting(false);
                }
              }}
              className="space-y-4"
            >
              <label className="sr-only" aria-hidden="true">
                Website
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
              <div>
                <label htmlFor="ea-name" className="block text-sm font-medium text-fg mb-1">Name</label>
                <input
                  id="ea-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  maxLength={100}
                  className="well w-full h-10 px-3 text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="ea-email" className="block text-sm font-medium text-fg mb-1">Email</label>
                <input
                  id="ea-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
                  required
                  maxLength={254}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "ea-error" : undefined}
                  autoComplete="email"
                  className="well w-full h-10 px-3 text-sm"
                  placeholder="you@studio.email"
                />
              </div>
              <div>
                <label htmlFor="ea-daw" className="block text-sm font-medium text-fg mb-1">What do you make music in now? (optional)</label>
                <input
                  id="ea-daw"
                  type="text"
                  value={daw}
                  onChange={(e) => setDaw(e.target.value)}
                  maxLength={120}
                  className="well w-full h-10 px-3 text-sm"
                  placeholder="FL Studio, Ableton, Reaper…"
                />
              </div>
              {error && <p id="ea-error" role="alert" className="text-error text-sm">{error}</p>}
              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-accent h-10 px-7 text-sm"
                >
                  {submitting ? "Sending…" : copy.cta}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
