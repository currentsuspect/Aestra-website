import React, { memo } from "react";
import { ArrowRight } from "lucide-react";
import type { PageProps } from "../types";

const LAST_UPDATED = "2026-08-01";
const formattedDate = new Date(LAST_UPDATED).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export const Terms = memo(({ setPage }: PageProps) => (
  <div className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-5 sm:px-6 min-h-screen">
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => setPage("home")}
        className="text-muted hover:text-fg mb-10 flex items-center text-sm transition-colors"
      >
        <ArrowRight className="rotate-180 w-4 h-4 mr-1.5" aria-hidden="true" /> Back to home
      </button>
      <p className="kicker mb-4">Terms</p>
      <h1 className="display text-4xl sm:text-5xl md:text-6xl text-fg mb-3">Terms of service</h1>
      <p className="text-muted text-sm mb-12">
        Last updated: <time dateTime={LAST_UPDATED}>{formattedDate}</time>
      </p>

      <div className="space-y-10 text-fg-muted text-[15px] leading-relaxed">
        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">The short version</h2>
          <p className="text-muted">
            Aestra is free to use. Everything you make with it is yours, including music you
            release, sell or make for clients. The license below limits what you can do with the
            Aestra software itself. Aestra is in alpha, so expect rough edges. It's built in public, and I'm
            committed to fixing what breaks.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">License</h2>
          <p className="text-muted">
            Aestra is licensed under the Aestra Studios Source-Available License (ASSAL) v1.2.
            The license covers the Aestra software and its source code. You may use the software, and modify
            your own private copy, for personal and educational purposes. Sharing modified versions
            publicly needs permission. Using the software itself commercially, such as
            building it into a product or making a competing DAW, needs a separate agreement. Making
            and selling music with Aestra is not commercial use of the software. See the full license text in the{" "}
            <a href="https://github.com/currentsuspect/Aestra/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4 hover:text-fg">
              LICENSE file
            </a>{" "}
            of the GitHub repository.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Your music is yours</h2>
          <p className="text-muted">
            Anything you create with Aestra — beats, mixes, stems, projects — belongs entirely to you.
            We have no claim on your creative output. We don't collect royalties, licensing fees,
            or attribution requirements. Your music is yours. Period.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Supporter &amp; Founding Supporters</h2>
          <ul className="space-y-2 list-disc list-inside text-muted">
            <li><span className="text-fg-muted">Supporter ($5/mo or $50/yr; KES 300/mo by M-Pesa in Kenya):</span> Subscription can be cancelled anytime. Recurring Supporter benefits continue until the end of the paid billing period.</li>
            <li><span className="text-fg-muted">Collaboration, when available:</span> Collaboration begins as asynchronous, versioned project sharing through Takes. No collaboration service exists today, and no storage allowance is offered or implied until one does. The intended shape: Supporters create and own shared workspaces, invited Core users join as editors or viewers without subscribing, and storage and deletion controls belong to the workspace owner. Any included allowance and the price of additional storage are published before the service launches.</li>
            <li><span className="text-fg-muted">After Supporter ends:</span> Only the cloud workspace becomes read-only: no uploads, new invitations, or cloud-history changes. Existing members can inspect history and download or export for at least 30 days, with warnings and an ownership-transfer option before later deletion.</li>
            <li><span className="text-fg-muted">Your local projects remain yours:</span> Lapsing never prevents anyone from opening or editing a downloaded project locally, exporting audio or stems, duplicating it as a local-only project, or using any free-Core functionality.</li>
            <li><span className="text-fg-muted">Founding Supporters:</span> The first 500 people to back Aestra, either with a one-time donation or as Supporters, receive a numbered digital Founding Supporter badge. Founding Supporters who subscribe also get their first year at the annual price. The badge is recognition only; it does not include lifetime cloud storage or any benefit beyond an active Supporter plan. A one-time donation does not create a subscription.</li>
            <li><span className="text-fg-muted">What is never paid:</span> Aestra itself, every plugin Aestra makes, and features that run on your own computer, including Muse running locally. Muse running on Aestra's servers will be priced separately, and its price published before it launches.</li>
            <li><span className="text-fg-muted">Refunds:</span> Refund eligibility is shown at checkout and remains subject to applicable consumer protection law.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Alpha disclaimer</h2>
          <p className="text-muted">
            Aestra is in active development. Features may change, break, or be removed.
            We recommend saving your projects frequently and keeping backups.
            To the maximum extent permitted by law, we are not responsible for lost work, corrupted
            projects, or audio dropouts during the alpha period. Aestra is still alpha software.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Third-party plugins</h2>
          <p className="text-muted">
            Aestra's VST3 and CLAP hosting is in alpha: since v0.8.2 it runs plugins in a separate
            process on Linux and Windows, and plugin windows on Windows have been tested on only one
            real machine so far.
            We are not responsible for third-party plugin behavior,
            stability, or licensing. Plugin crashes are sandboxed where possible, but we cannot
            guarantee isolation for all plugin formats. You install third-party plugins at your own risk;
            Aestra does not endorse or audit them.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Changes to these terms</h2>
          <p className="text-muted">
            We may update these terms as Aestra evolves. For material changes, we'll post a notice on the
            website and through community channels at least 14 days before the change takes effect.
            Where the change materially affects you, you may stop using Aestra before the effective date
            as your opt-out.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Governing law</h2>
          <p className="text-muted">
            These terms are governed by the laws of the jurisdiction in which Aestra Studios is
            registered, without prejudice to any mandatory consumer-protection rights you have under
            the law of your country of residence.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Questions about these terms</h2>
          <p className="text-muted">
            Anything contractual — these terms, refunds, licensing, or a takedown request — goes to{" "}
            <a href="mailto:legal@aestra.studio" className="text-fg underline underline-offset-4 hover:text-fg">
              legal@aestra.studio
            </a>
            . If you just need help with the software,{" "}
            <a href="mailto:support@aestra.studio" className="text-fg underline underline-offset-4 hover:text-fg">
              support@aestra.studio
            </a>
            {" "}will get you there faster.
          </p>
        </section>
      </div>
    </div>
  </div>
));
