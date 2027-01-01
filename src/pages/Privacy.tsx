import React, { memo } from "react";
import { ArrowRight } from "lucide-react";
import type { PageProps } from "../types";

const LAST_UPDATED = "2027-01-01";
const formattedDate = new Date(LAST_UPDATED).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export const Privacy = memo(({ setPage }: PageProps) => (
  <div className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-5 sm:px-6 min-h-screen">
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => setPage("home")}
        className="text-muted hover:text-fg mb-10 flex items-center text-sm transition-colors"
      >
        <ArrowRight className="rotate-180 w-4 h-4 mr-1.5" aria-hidden="true" /> Back to home
      </button>
      <p className="kicker mb-4">Privacy</p>
      <h1 className="display text-4xl sm:text-5xl md:text-6xl text-fg mb-3">Privacy policy</h1>
      <p className="text-muted text-sm mb-12">
        Last updated: <time dateTime={LAST_UPDATED}>{formattedDate}</time>
      </p>

      <div className="space-y-10 text-fg-muted text-[15px] leading-relaxed">
        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">What we collect</h2>
          <ul className="space-y-2 list-disc list-inside text-muted">
            <li><span className="text-fg-muted">Waitlist details</span> — your email address and, where the form asks for them, your name and current DAW.</li>
            <li><span className="text-fg-muted">Hosting logs</span> — like any web host, ours (Vercel) sees the technical details of a request, such as your IP address, the page you asked for and your browser, in order to serve the site and keep it secure.</li>
            <li><span className="text-fg-muted">Crash reports</span>: only the ones you choose to send, and only from test builds for now.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">What we don't collect</h2>
          <ul className="space-y-2 list-disc list-inside text-muted">
            <li>No cookies for tracking or advertising.</li>
            <li>No analytics service, tracking pixels or third-party scripts, fonts or embeds on this website.</li>
            <li>No ID for you or your computer, and no profile of what you do.</li>
            <li>No sale of personal data to third parties. Ever.</li>
            <li>No looking at your music, projects or files. The one thing that can hold a piece of them is a crash report you choose to send, explained below.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Waitlist emails</h2>
          <p className="text-muted">
            Waitlist submissions go through our server-side endpoint and are stored as contacts by{" "}
            <a
              href="https://resend.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg underline underline-offset-4 hover:text-fg"
            >
              Resend
            </a>
            , our email delivery and contact-management provider. We use those details solely for the list you joined and the related launch or access notifications.
            We will not sell or share your email, or add you to an unrelated marketing list.
            You can request removal at any time.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">What stays in your browser</h2>
          <p className="text-muted">
            The demos on the Features page keep the loop you make in your browser's local storage, on your own
            device only, so it's there when you come back. If you drop an audio file into a demo, it's decoded in
            your browser and is never uploaded. The site also remembers your theme choice the same way.
            You can clear all of it by clearing this site's data in your browser.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">What Aestra sends</h2>
          <p className="text-muted mb-3">
            Your music, projects, settings and what Muse learns about you stay on your computer. Aestra goes online by
            itself for one thing, looking for updates, and you can turn that off.
          </p>
          <ul className="space-y-2 list-disc list-inside text-muted">
            <li><span className="text-fg-muted">Update check</span>: shortly after it starts, then once a day, Aestra asks our server if there is a newer version for your system. Turn it off in Settings &gt; Updates.</li>
            <li><span className="text-fg-muted">Things you ask for</span>: updates, the demo song and helper tools are downloaded from our server when you choose them.</li>
            <li><span className="text-fg-muted">Early access keys</span>: if we gave you one, we keep the name we made it for, the first and last day it was used, the system and the last build it downloaded.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Crash reports in test builds</h2>
          <p className="text-muted">
            The public beta (0.9.0-beta.2) can't send a crash report. The test builds we post on Discord can,
            from 0.9.0-beta.2.2 on. After a crash, Aestra asks you, every time. Nothing is sent unless you press
            Send. A report has the version, your system, where it crashed, the plugin involved if there was one,
            and the last lines of the log. On Windows it also has a small snapshot of the memory Aestra was
            using at that moment, which can include bits of what you had open. We take your account name out of
            the text, you can read it first, and we delete it after 90 days.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Counting downloads and use</h2>
          <p className="text-muted">
            We don't keep a count of downloads, or of how many copies of Aestra are in use. If we start, it will
            be as totals that never say who you are, and this page will explain it first. Download links on this
            site can carry one word for the site you came from, such as YouTube, but nothing records it. Our
            download server runs on Cloudflare, which, like any host, handles your IP address to send you the
            file.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Muse</h2>
          <p className="text-muted">
            Muse currently runs locally on your machine. Its local workflow does not require
            audio, MIDI, or project data to be sent to a hosted model. If Aestra later offers
            model training or a hosted Muse service, that will be a separate opt-in service
            with its data use and pricing disclosed before anything leaves your machine.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Future collaboration workspaces</h2>
          <p className="text-muted">
            Collaboration is not available yet. When it ships, project files and account identifiers
            must be stored and transmitted to provide the shared workspace you choose to use. Invited
            collaborators receive access only through that workspace. Cloud-workspace deletion never deletes
            downloaded local copies. Retention, deletion, subprocessors, security, and version-history compaction
            details will be published before collaboration launches.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Your rights</h2>
          <p className="text-muted">
            You can request access to, correction of, or deletion of any personal data we hold about you.
            Email{" "}
            <a href="mailto:legal@aestra.studio" className="text-fg underline underline-offset-4 hover:text-fg">
              legal@aestra.studio
            </a>
            {" "}— use email rather than a public issue tracker, since making the request usually means
            telling us which address is yours. We aim to respond to verified requests within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Governing law</h2>
          <p className="text-muted">
            This policy is provided in good faith. Where local consumer or data-protection law (such as the EU GDPR, UK GDPR, or California CCPA) grants you additional rights, those rights apply in addition to anything stated here.
            Disputes will be handled in the jurisdiction of Aestra Studios' registered place of business, without prejudice to your mandatory local protections.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-fg mb-3">Contact</h2>
          <p className="text-muted">
            Privacy questions, data requests, and anything else about this policy go to{" "}
            <a href="mailto:legal@aestra.studio" className="text-fg underline underline-offset-4 hover:text-fg">
              legal@aestra.studio
            </a>
            . Found a security problem? That has its own address —{" "}
            <a href="mailto:security@aestra.studio" className="text-fg underline underline-offset-4 hover:text-fg">
              security@aestra.studio
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  </div>
));
