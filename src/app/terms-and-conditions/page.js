import Link from "next/link";
import SectionLink from "@/components/SectionLink";

export const metadata = {
  title: "Terms & Conditions | SongLume AI Music Generator",
  description:
    "Read the terms for using SongLume's AI music generator, song creation tools, audio uploads, AI covers, track extension features, website, and app.",
  keywords: [
    "SongLume terms and conditions",
    "AI music generator terms",
    "AI song generator terms",
    "music creation app terms",
  ],
  openGraph: {
    title: "Terms & Conditions | SongLume",
    description:
      "Terms governing the SongLume AI music generator, website, mobile app, and music creation features.",
    type: "website",
  },
};

const sectionLinks = [
  ["about", "About SongLume"],
  ["eligibility", "Eligibility and accounts"],
  ["music-content", "Your music and content"],
  ["ai-output", "AI-generated output"],
  ["acceptable-use", "Acceptable use"],
  ["ownership", "Ownership and licenses"],
  ["payments", "Plans and payments"],
  ["availability", "Service availability"],
  ["third-parties", "Third-party services"],
  ["termination", "Suspension and termination"],
  ["disclaimers", "Disclaimers"],
  ["liability", "Limitation of liability"],
  ["law", "Governing law"],
  ["changes", "Changes to these terms"],
  ["contact", "Contact us"],
];

const headingClass =
  "scroll-mt-24 text-2xl font-bold leading-tight text-white sm:text-3xl";
const linkClass =
  "font-semibold text-[#D3BBFF] underline decoration-[#8A36F6] underline-offset-4 transition hover:text-white";

export default function TermsAndConditionsPage() {
  return (
    <main className="w-full flex-1 bg-[#0D0D0D] text-neutral-200">
      <section className="relative overflow-hidden border-b border-white/10 px-0 py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6A00F4]/25 blur-3xl sm:h-96 sm:w-96"
        />
        <div className="mycontainer relative">
          <nav aria-label="Breadcrumb" className="text-sm text-neutral-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#D3BBFF]">
                Terms &amp; Conditions
              </li>
            </ol>
          </nav>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#FF3D81]">
            SongLume Legal
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
            These Terms &amp; Conditions explain the rules for using the
            SongLume website, mobile app, AI music generator, song creation
            tools, audio upload features, AI covers, and track extension
            services.
          </p>
          <p className="mt-5 text-sm font-medium text-neutral-400 sm:text-base">
            Last updated: <time dateTime="2026-12-23">December 23, 2026</time>
          </p>
        </div>
      </section>

      <div className="mycontainer grid gap-8 py-10 sm:py-14 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 lg:py-20">
        <aside className="h-fit rounded-3xl border border-white/10 bg-[#1E1E1E] p-5 sm:p-6 lg:sticky lg:top-6">
          <h2 className="text-lg font-bold text-white">On this page</h2>
          <ol className="mt-4 grid gap-1 text-sm leading-6 text-neutral-300 sm:grid-cols-2 lg:grid-cols-1">
            {sectionLinks.map(([id, label], index) => (
              <li key={id}>
                <SectionLink
                  id={id}
                  className="block rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-[#D3BBFF]"
                >
                  {index + 1}. {label}
                </SectionLink>
              </li>
            ))}
          </ol>
        </aside>

        <article className="min-w-0 rounded-3xl border border-white/10 bg-[#161616] p-5 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">
          <div className="space-y-10 text-base leading-7 text-neutral-300 sm:space-y-12 sm:text-lg sm:leading-8">
            <section aria-labelledby="acceptance-heading">
              <h2 id="acceptance-heading" className={headingClass}>
                Agreement to these terms
              </h2>
              <p className="mt-4">
                By accessing or using SongLume, you agree to these Terms &amp;
                Conditions and our{" "}
                <Link href="/privacy-policy" className={linkClass}>
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the services. If you use
                SongLume for a company or another person, you confirm that you
                are authorized to accept these terms on their behalf.
              </p>
            </section>

            <section aria-labelledby="about">
              <h2 id="about" className={headingClass}>
                1. About SongLume
              </h2>
              <p className="mt-4">
                SongLume is an AI-powered music creation service designed to
                help creators turn text prompts, lyrics, moods, song
                descriptions, and uploaded audio into new musical material.
                Features may include AI song generation, custom mood controls,
                AI cover creation, audio transformation, and tools that extend
                an existing track with new sections.
              </p>
              <p className="mt-4">
                Features, output formats, generation limits, device support,
                and regional availability may change as the product develops.
                You can learn more about current capabilities on the{" "}
                <SectionLink
                  id="features"
                  targetPath="/"
                  className={linkClass}
                >
                  SongLume features section
                </SectionLink>
                .
              </p>
            </section>

            <section aria-labelledby="eligibility">
              <h2 id="eligibility" className={headingClass}>
                2. Eligibility and account responsibility
              </h2>
              <p className="mt-4">
                You must be legally able to enter a binding agreement where you
                live. If you are below the age of legal majority, a parent or
                legal guardian must review and accept these terms for you where
                permitted by law.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#FF3D81]">
                <li>Provide accurate information when SongLume requests it.</li>
                <li>Keep account credentials and devices secure.</li>
                <li>
                  Accept responsibility for activity performed through your
                  account or device.
                </li>
                <li>
                  Tell us promptly if you suspect unauthorized access or a
                  security issue.
                </li>
              </ul>
            </section>

            <section aria-labelledby="music-content">
              <h2 id="music-content" className={headingClass}>
                3. Your prompts, lyrics, audio, and music content
              </h2>
              <p className="mt-4">
                You retain any rights you already hold in the prompts, original
                lyrics, recordings, audio files, and other material you submit
                to SongLume. You grant us a limited, worldwide, non-exclusive
                license to host, copy, process, modify, transmit, and display
                that material only as reasonably needed to provide, secure,
                maintain, and improve the service or complete your requests.
              </p>
              <p className="mt-4">
                You must own your submitted content or have all permissions
                required to use it with an AI music service. Do not upload a
                commercial song, vocal performance, sample, lyrics, or another
                person&apos;s voice merely because you can access it. You are
                responsible for copyright, performer, publicity, privacy,
                trademark, and contractual clearances connected to your input.
              </p>
            </section>

            <section aria-labelledby="ai-output">
              <h2 id="ai-output" className={headingClass}>
                4. AI-generated music and output
              </h2>
              <p className="mt-4">
                AI-generated output can be unpredictable. SongLume does not
                guarantee that a generated song, beat, melody, cover, lyric, or
                extended track will be unique, accurate, error-free, or suitable
                for a particular project. Similar prompts from different users
                may produce similar results.
              </p>
              <p className="mt-4">
                Before publishing, distributing, monetizing, licensing, or
                performing output, review it carefully and confirm that your
                intended use complies with applicable law, platform rules, and
                any plan-specific license shown in SongLume. SongLume does not
                provide legal clearance or guarantee that output will qualify
                for copyright protection in every country.
              </p>
            </section>

            <section aria-labelledby="acceptable-use">
              <h2 id="acceptable-use" className={headingClass}>
                5. Acceptable use
              </h2>
              <p className="mt-4">You may not use SongLume to:</p>
              <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#FF3D81]">
                <li>
                  Infringe copyright, music publishing rights, performer
                  rights, trademarks, privacy, publicity, or other rights.
                </li>
                <li>
                  Impersonate a real artist or clone, imitate, or misrepresent a
                  person&apos;s voice or identity without proper authorization.
                </li>
                <li>
                  Create or distribute unlawful, fraudulent, deceptive,
                  defamatory, hateful, exploitative, or abusive material.
                </li>
                <li>
                  Upload malware, bypass safeguards, probe our systems, access
                  another user&apos;s data, or disrupt the service.
                </li>
                <li>
                  Scrape, resell, sublicense, reverse engineer, or exploit the
                  service or its models except where law expressly permits it.
                </li>
                <li>
                  Use automated requests that place an unreasonable load on
                  SongLume or evade generation limits.
                </li>
              </ul>
            </section>

            <section aria-labelledby="ownership">
              <h2 id="ownership" className={headingClass}>
                6. SongLume ownership and limited license
              </h2>
              <p className="mt-4">
                SongLume and its licensors own the website, app, software,
                interfaces, models, workflows, brand elements, graphics, and
                original service content, excluding content you provide.
                Subject to these terms, we give you a personal, limited,
                revocable, non-exclusive, non-transferable license to use the
                service for its intended music creation purposes.
              </p>
              <p className="mt-4">
                “SongLume,” associated logos, and product designs may not be
                copied or used to suggest sponsorship or endorsement without
                written permission.
              </p>
            </section>

            <section aria-labelledby="payments">
              <h2 id="payments" className={headingClass}>
                7. Plans, purchases, and subscriptions
              </h2>
              <p className="mt-4">
                Some features may be free while others may require credits, a
                purchase, or a subscription. Price, billing period, generation
                limits, renewal terms, taxes, and cancellation options will be
                shown before purchase. When payment is handled by Apple or
                another app marketplace, its billing, cancellation, and refund
                rules also apply. Manage those purchases through the relevant
                marketplace account.
              </p>
            </section>

            <section aria-labelledby="availability">
              <h2 id="availability" className={headingClass}>
                8. Service availability and changes
              </h2>
              <p className="mt-4">
                We may add, change, limit, suspend, or remove a feature to
                improve SongLume, address security or legal concerns, manage
                technical capacity, or update third-party integrations. We do
                not guarantee uninterrupted access, permanent storage, or
                compatibility with every device, audio format, browser, or
                distribution platform. Keep your own copies of important
                prompts, source recordings, and generated tracks.
              </p>
            </section>

            <section aria-labelledby="third-parties">
              <h2 id="third-parties" className={headingClass}>
                9. Third-party services and links
              </h2>
              <p className="mt-4">
                SongLume may link to app stores, social networks, distribution
                services, or other external websites. Links made available
                through the{" "}
                <SectionLink id="home" targetPath="/" className={linkClass}>
                  SongLume website
                </SectionLink>{" "}
                may open an external service or marketplace. Third parties
                operate under their own terms and privacy policies. We do not
                control their availability, content, security, or transactions.
              </p>
            </section>

            <section aria-labelledby="termination">
              <h2 id="termination" className={headingClass}>
                10. Suspension and termination
              </h2>
              <p className="mt-4">
                You may stop using SongLume at any time. We may restrict or
                terminate access when we reasonably believe these terms have
                been materially violated, an account creates a security or
                legal risk, fees remain unpaid, or the service is being abused.
                Provisions concerning ownership, licenses already granted,
                disclaimers, liability, and disputes survive termination where
                their nature requires it.
              </p>
            </section>

            <section aria-labelledby="disclaimers">
              <h2 id="disclaimers" className={headingClass}>
                11. Disclaimers
              </h2>
              <p className="mt-4">
                To the maximum extent permitted by law, SongLume is provided
                “as is” and “as available.” We disclaim implied warranties of
                merchantability, fitness for a particular purpose,
                non-infringement, and uninterrupted operation. We do not
                promise that generated music will be commercially successful,
                accepted by a distributor, eligible for monetization, or free
                from resemblance to existing material.
              </p>
            </section>

            <section aria-labelledby="liability">
              <h2 id="liability" className={headingClass}>
                12. Limitation of liability
              </h2>
              <p className="mt-4">
                To the maximum extent allowed by applicable law, SongLume, its
                operator, affiliates, and service providers will not be liable
                for indirect, incidental, special, consequential, exemplary,
                or punitive damages, or for lost data, revenue, profits,
                opportunities, reputation, or creative work arising from use
                of the service. Nothing here excludes or limits liability that
                cannot legally be excluded or limited.
              </p>
            </section>

            <section aria-labelledby="law">
              <h2 id="law" className={headingClass}>
                13. Governing law and disputes
              </h2>
              <p className="mt-4">
                These terms are governed by the laws of Pakistan, without
                regard to conflict-of-law principles. Before starting formal
                proceedings, please contact us and allow a reasonable
                opportunity to resolve the concern informally. Courts with
                lawful jurisdiction in Pakistan will hear disputes unless
                mandatory consumer law in your location requires otherwise.
              </p>
            </section>

            <section aria-labelledby="changes">
              <h2 id="changes" className={headingClass}>
                14. Changes to these terms
              </h2>
              <p className="mt-4">
                We may update these terms when SongLume, the law, or our
                security practices change. The revised terms will appear on
                this page with a new “Last updated” date. Where appropriate,
                we may provide additional notice of a material change.
                Continued use after the effective date means you accept the
                updated terms.
              </p>
            </section>

            <section
              aria-labelledby="contact"
              className="rounded-2xl border border-[#8A36F6]/40 bg-[#6A00F4]/10 p-5 sm:p-7"
            >
              <h2 id="contact" className={headingClass}>
                15. Contact us
              </h2>
              <p className="mt-4">
                Questions about these Terms &amp; Conditions can be sent to{" "}
                <a href="mailto:Suport@songlume.com" className={linkClass}>
                  Suport@songlume.com
                </a>
                . You may also use the{" "}
                <SectionLink id="contact" targetPath="/" className={linkClass}>
                  SongLume contact form
                </SectionLink>
                .
              </p>
              <address className="mt-4 not-italic text-neutral-400">
                Devsrank Pvt. Ltd.
                <br />
                Faisalabad, Pakistan
              </address>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
