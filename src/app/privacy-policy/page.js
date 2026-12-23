import Link from "next/link";
import SectionLink from "@/components/SectionLink";

export const metadata = {
  title: "Privacy Policy | SongLume AI Music Generator",
  description:
    "Learn how SongLume handles prompts, lyrics, uploaded audio, generated music, contact details, and technical data across its AI music website and app.",
  keywords: [
    "SongLume privacy policy",
    "AI music generator privacy",
    "AI song generator data policy",
    "music creation app privacy",
  ],
  openGraph: {
    title: "Privacy Policy | SongLume",
    description:
      "How SongLume collects, uses, protects, and shares information across its AI music generator, website, and app.",
    type: "website",
  },
};

const sectionLinks = [
  ["scope", "Scope"],
  ["collect", "Information we collect"],
  ["use", "How we use information"],
  ["ai-processing", "AI and audio processing"],
  ["legal-bases", "Legal bases"],
  ["sharing", "How we share information"],
  ["cookies", "Cookies and analytics"],
  ["retention", "Data retention"],
  ["security", "Data security"],
  ["transfers", "International transfers"],
  ["rights", "Your choices and rights"],
  ["children", "Children's privacy"],
  ["external", "External services"],
  ["updates", "Policy updates"],
  ["contact", "Contact us"],
];

const headingClass =
  "scroll-mt-24 text-2xl font-bold leading-tight text-white sm:text-3xl";
const subheadingClass = "mt-6 text-xl font-bold text-white sm:text-2xl";
const linkClass =
  "font-semibold text-[#D3BBFF] underline decoration-[#8A36F6] underline-offset-4 transition hover:text-white";

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full flex-1 bg-[#0D0D0D] text-neutral-200">
      <section className="relative overflow-hidden border-b border-white/10 px-0 py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FF3D81]/15 blur-3xl sm:h-96 sm:w-96"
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
                Privacy Policy
              </li>
            </ol>
          </nav>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#FF3D81]">
            SongLume Legal
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
            This Privacy Policy explains how SongLume collects, uses, stores,
            and shares information when you explore our website or use our AI
            music generator, mobile app, audio tools, blog, and contact
            features.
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
            <section aria-labelledby="summary-heading">
              <h2 id="summary-heading" className={headingClass}>
                Privacy at SongLume
              </h2>
              <p className="mt-4">
                SongLume processes information to create the music you request,
                operate and secure the service, respond to you, and improve the
                product. Your prompts and uploaded audio can contain personal or
                copyrighted material, so only submit content you are permitted
                to use and avoid unnecessary sensitive information.
              </p>
              <p className="mt-4">
                This policy should be read with our{" "}
                <Link href="/terms-and-conditions" className={linkClass}>
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </section>

            <section aria-labelledby="scope">
              <h2 id="scope" className={headingClass}>
                1. Scope of this policy
              </h2>
              <p className="mt-4">
                This policy applies to the SongLume website, AI song generator,
                mobile application, text and lyric prompts, custom mood tools,
                audio uploads, AI cover features, music extension tools, blog,
                support communications, and other services that link to this
                page. It does not govern a third-party app store, social
                platform, music distributor, or external website operating
                under its own policy.
              </p>
            </section>

            <section aria-labelledby="collect">
              <h2 id="collect" className={headingClass}>
                2. Information we collect
              </h2>

              <h3 className={subheadingClass}>Information you provide</h3>
              <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#FF3D81]">
                <li>
                  <strong className="text-white">Account details:</strong> such
                  as your name, email address, sign-in information, and settings
                  when account functionality is available.
                </li>
                <li>
                  <strong className="text-white">Creative inputs:</strong> text
                  prompts, song descriptions, lyrics, genre, instruments,
                  tempo, mood choices, and other generation instructions.
                </li>
                <li>
                  <strong className="text-white">Audio and music files:</strong>{" "}
                  recordings or tracks you choose to upload for AI covers,
                  transformation, remixing, or track extension.
                </li>
                <li>
                  <strong className="text-white">Generated content:</strong>{" "}
                  songs, beats, covers, extended sections, and related output
                  associated with your requests.
                </li>
                <li>
                  <strong className="text-white">Communications:</strong> your
                  name, email, selected subject, message, feedback, and security
                  check response when you use our contact form or request help.
                </li>
                <li>
                  <strong className="text-white">Purchase information:</strong>{" "}
                  transaction status, plan, credits, and subscription details.
                  Full payment card data is generally handled by the relevant
                  app store or payment provider rather than SongLume.
                </li>
              </ul>

              <h3 className={subheadingClass}>
                Information collected automatically
              </h3>
              <p className="mt-4">
                When you use SongLume, we or providers working for us may
                receive an IP address, browser and device type, operating
                system, app version, language, approximate location derived
                from IP, referring page, pages and features used, timestamps,
                generation events, crash reports, and diagnostic or security
                logs. Cookies, local storage, and similar technologies may also
                store session, preference, analytics, and security data.
              </p>

              <h3 className={subheadingClass}>
                Information from third parties
              </h3>
              <p className="mt-4">
                App marketplaces, authentication providers, analytics vendors,
                or connected services may provide limited information such as
                installation status, purchase confirmation, subscription state,
                device identifiers, or account authentication details. What we
                receive depends on the service, your choices, and its policy.
              </p>
            </section>

            <section aria-labelledby="use">
              <h2 id="use" className={headingClass}>
                3. How we use information
              </h2>
              <p className="mt-4">We may use information to:</p>
              <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#FF3D81]">
                <li>
                  Generate songs, beats, covers, lyrics, or extended music based
                  on your selected prompts, moods, and audio.
                </li>
                <li>
                  Upload, process, store, play, download, and manage content at
                  your direction.
                </li>
                <li>
                  Create and maintain accounts, preferences, generation limits,
                  purchases, credits, and subscriptions where available.
                </li>
                <li>
                  Respond to contact messages, support requests, privacy
                  requests, and feedback.
                </li>
                <li>
                  Monitor performance, troubleshoot errors, research usage
                  patterns, and improve SongLume features and user experience.
                </li>
                <li>
                  Detect spam, fraud, abuse, copyright complaints, security
                  incidents, and violations of our terms.
                </li>
                <li>
                  Meet legal obligations and protect users, SongLume, our
                  operator, and the public.
                </li>
                <li>
                  Send essential service notices and, where permitted, product
                  updates or marketing you can opt out of.
                </li>
              </ul>
            </section>

            <section aria-labelledby="ai-processing">
              <h2 id="ai-processing" className={headingClass}>
                4. AI and audio processing
              </h2>
              <p className="mt-4">
                When you use an AI music feature, the information needed for
                that request—such as your prompt, lyrics, settings, uploaded
                audio, or a relevant portion of a track—may be processed by
                SongLume and technology providers that help us generate output,
                store files, prevent misuse, or maintain service quality.
              </p>
              <p className="mt-4">
                Avoid including government identifiers, financial account
                details, health information, private conversations, or other
                highly sensitive data in prompts, lyrics, or recordings.
                SongLume does not use generated music by itself to make
                decisions that produce legal or similarly significant effects
                on you.
              </p>
            </section>

            <section aria-labelledby="legal-bases">
              <h2 id="legal-bases" className={headingClass}>
                5. Legal bases for processing
              </h2>
              <p className="mt-4">
                Where applicable law requires a legal basis, we process
                information to perform our contract with you, respond to your
                request, comply with legal obligations, pursue legitimate
                interests such as operating and securing SongLume, or based on
                consent. You may withdraw consent at any time, but withdrawal
                does not affect earlier processing or processing supported by
                another lawful basis.
              </p>
            </section>

            <section aria-labelledby="sharing">
              <h2 id="sharing" className={headingClass}>
                6. How we share information
              </h2>
              <p className="mt-4">
                We do not sell your uploaded audio or prompts as a data broker.
                We may disclose information in the following circumstances:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#FF3D81]">
                <li>
                  <strong className="text-white">Service providers:</strong>{" "}
                  vendors supporting hosting, cloud storage, AI processing,
                  audio processing, analytics, security, email, customer
                  support, and payments, subject to appropriate obligations.
                </li>
                <li>
                  <strong className="text-white">At your direction:</strong>{" "}
                  when you download, publish, share, distribute, or connect
                  music to another person, platform, or service.
                </li>
                <li>
                  <strong className="text-white">Legal and safety:</strong> when
                  reasonably necessary to comply with law or legal process,
                  investigate misuse, enforce our terms, or protect rights,
                  safety, and security.
                </li>
                <li>
                  <strong className="text-white">Business changes:</strong> in
                  connection with a financing, merger, reorganization,
                  acquisition, or transfer of business assets, with suitable
                  protections.
                </li>
                <li>
                  <strong className="text-white">With your consent:</strong> for
                  another purpose that we explain before you authorize it.
                </li>
              </ul>
            </section>

            <section aria-labelledby="cookies">
              <h2 id="cookies" className={headingClass}>
                7. Cookies, local storage, and analytics
              </h2>
              <p className="mt-4">
                SongLume may use cookies and similar technologies to maintain
                sessions, remember preferences, protect forms, measure traffic,
                diagnose performance, and understand feature use. Browser and
                device controls can block or remove these technologies, but
                some features may then work incorrectly. Where required, we
                request consent before using non-essential cookies or similar
                tools.
              </p>
            </section>

            <section aria-labelledby="retention">
              <h2 id="retention" className={headingClass}>
                8. Data retention
              </h2>
              <p className="mt-4">
                We keep information only as long as reasonably necessary to
                deliver SongLume, maintain an account, complete a generation or
                support request, comply with legal and accounting duties,
                resolve disputes, prevent abuse, and enforce agreements. The
                period varies by data type and feature. Deleted prompts, audio,
                music, or account data may remain temporarily in backups,
                fraud-prevention records, or security logs before deletion or
                anonymization.
              </p>
            </section>

            <section aria-labelledby="security">
              <h2 id="security" className={headingClass}>
                9. Data security
              </h2>
              <p className="mt-4">
                We use reasonable administrative, technical, and organizational
                measures designed to protect information against unauthorized
                access, alteration, disclosure, loss, and misuse. No internet
                transmission or storage system can be guaranteed completely
                secure. Protect your device and credentials, use a strong
                password when available, and keep separate copies of important
                source audio and generated music.
              </p>
            </section>

            <section aria-labelledby="transfers">
              <h2 id="transfers" className={headingClass}>
                10. International data transfers
              </h2>
              <p className="mt-4">
                SongLume and providers working for us may process information
                in countries other than your own. Their privacy laws may differ
                from those in your location. Where required, we use recognized
                safeguards for cross-border transfers and continue to handle
                information as described in this policy.
              </p>
            </section>

            <section aria-labelledby="rights">
              <h2 id="rights" className={headingClass}>
                11. Your privacy choices and rights
              </h2>
              <p className="mt-4">
                Depending on where you live, you may have rights to request
                access to, correction of, deletion of, or a portable copy of
                personal information. You may also be able to object to or
                restrict certain processing, withdraw consent, opt out of
                marketing, or complain to a data protection authority.
              </p>
              <p className="mt-4">
                Use available account and content controls when possible, or
                contact us using the details below. We may verify your identity
                before completing a request. Certain data may be retained when
                permitted or required by law, including security, transaction,
                dispute, and fraud-prevention records.
              </p>
            </section>

            <section aria-labelledby="children">
              <h2 id="children" className={headingClass}>
                12. Children&apos;s privacy
              </h2>
              <p className="mt-4">
                SongLume is not directed to children below the minimum age at
                which they may consent to online data processing in their
                country. We do not knowingly collect a child&apos;s personal
                information without appropriate authorization. If you believe a
                child submitted information improperly, contact us so we can
                review and take appropriate action.
              </p>
            </section>

            <section aria-labelledby="external">
              <h2 id="external" className={headingClass}>
                13. External services and app stores
              </h2>
              <p className="mt-4">
                Our website may link to a marketplace, social network, music
                platform, or another external service. A link available through
                the{" "}
                <SectionLink id="home" targetPath="/" className={linkClass}>
                  SongLume website or app
                </SectionLink>{" "}
                may open a third-party marketplace. Its provider may
                independently process downloads, subscriptions, purchases, and
                device data. Review the third party&apos;s policy before providing
                information.
              </p>
            </section>

            <section aria-labelledby="updates">
              <h2 id="updates" className={headingClass}>
                14. Updates to this policy
              </h2>
              <p className="mt-4">
                We may update this Privacy Policy as SongLume, our technology,
                or legal obligations change. We will publish the revised policy
                here and update the date at the top. If a change materially
                affects how we use personal information, we may provide an
                additional notice where reasonably practical or legally
                required.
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
                To ask a privacy question or submit a privacy request, email{" "}
                <a href="mailto:Suport@songlume.com" className={linkClass}>
                  Suport@songlume.com
                </a>{" "}
                or use the{" "}
                <SectionLink id="contact" targetPath="/" className={linkClass}>
                  SongLume contact form
                </SectionLink>
                . Describe your request clearly and include the email connected
                to your account, if applicable.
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
