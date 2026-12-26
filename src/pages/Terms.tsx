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
