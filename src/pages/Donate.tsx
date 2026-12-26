import { ArrowRight, Heart } from "lucide-react";

import { useLaunchClock } from "../launch/clock";
import type { PageProps } from "../types";

/* /donate: the one thing that opens with the beta besides the download. The home page sends people here right after
   they press a download button (?from=windows or ?from=linux), and the Paystack Payment Page can send them back here
   after paying (Paystack adds ?reference=...). The donate link itself comes from /api/launch (shared/donate.ts), so
   until PAYSTACK_DONATE_URL is set in Vercel the page says donations aren't open yet. A return from Paystack is only
   a thank-you: it isn't proof of payment, and nothing here depends on it. */

const params = () => (typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.search));

const QUESTIONS: [string, string][] = [
  [
    "Do I have to donate?",
    "No. Aestra is free with no limits, and a donation doesn't unlock any feature. The download is yours either way.",
  ],
  [
    "How does paying work?",
    "The button opens a Paystack page where you choose the amount and pay. It shows the name PlainSight Digital, the business behind Aestra. Paystack handles the payment and emails your receipt, so your payment details never touch this site.",
  ],
  [
    "Is this the Supporter plan?",
    "No. Supporter isn't open yet. This is a one-off donation toward building Aestra. It still counts: the first 500 people to back Aestra, by donating or as Supporters, get a numbered Founding Supporter badge.",
  ],
];

export const Donate = ({ setPage }: PageProps) => {
  const clock = useLaunchClock(60_000);
  const q = params();
  const from = q.get("from") === "windows" ? "windows" : q.get("from") === "linux" ? "linux" : null;
  const returned = q.has("reference") || q.has("trxref");
  const donate = clock.donate;
  const again = from && clock.downloads ? clock.downloads[from] : null;

  const heading = returned ? "Thank you." : from ? "Your download is starting." : "Keep Aestra free.";

  return (
    <div className="pt-24 sm:pt-40 pb-16 sm:pb-32 px-5 sm:px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <p className="kicker mb-4">Donate</p>
        <h1 className="display text-4xl sm:text-5xl md:text-6xl text-fg mb-4">{heading}</h1>

        {returned ? (
          <p className="text-muted text-base sm:text-lg max-w-xl leading-relaxed">
            Thanks for supporting Aestra. Paystack emails your receipt, and the donation goes straight into building
            the next version.
          </p>
        ) : (
          <>
            <p className="text-muted text-base sm:text-lg max-w-xl leading-relaxed">
              Aestra is free, and it stays free: the whole DAW and every plugin. I build it on my own, and donations
              are how it keeps going. If it's useful to you, any amount helps.
            </p>
            {again && (
              <p className="mt-3 text-[13px] text-dim">
                Didn't start? <a href={again} className="underline hover:text-fg transition-colors">Download it again</a>.
              </p>
            )}
          </>
        )}

        {!returned && (
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            {donate ? (
              <a href={donate} target="_blank" rel="noopener noreferrer" className="btn btn-accent h-12 px-6 text-base">
                <Heart className="w-4 h-4 mr-2" aria-hidden="true" /> Donate with Paystack
              </a>
            ) : (
              <p className="m-0 text-muted text-[15px]">Donations are open. The button shows here in a moment.</p>
            )}
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                setPage("home");
              }}
              className="btn btn-quiet h-12 px-4 text-sm"
            >
              Not now <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
            </a>
          </div>
        )}

        <dl className="mt-16 border-t border-border/80">
          {QUESTIONS.map(([question, answer]) => (
            <div key={question} className="py-5 border-b border-border/80">
              <dt className="text-fg text-[15px] font-medium">{question}</dt>
              <dd className="m-0 mt-1.5 text-[14px] text-muted leading-relaxed max-w-2xl">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};
