import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PlayifyOnlyMark } from '@/components/brand/PlayifyLogo';
import { RollText } from '@/components/motion/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Privacy Policy | Playify',
  description:
    'Privacy Policy for Playify operated by YUGORA VENTURES AND TECHNOLOGIES LLP (LLPIN: ADA-5237).',
};

export default function PrivacyPage() {
  return (
    <div data-nav-theme="light" className="min-h-screen bg-[#111112] px-5 pb-20 pt-32 text-[#F4F4ED] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1DB954]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> <RollText>Back</RollText>
        </Link>

        <div className="mt-6">
          <PlayifyOnlyMark />
        </div>
        <h1 className="mt-5 font-ln-display text-4xl font-extrabold text-[#F4F4ED] sm:text-5xl">Privacy Policy</h1>
        <p className="mt-2 text-xs font-semibold text-zinc-400">Last Updated: 30/11/2026</p>

        <article className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-[#121212] p-6 text-sm leading-relaxed text-zinc-300 sm:p-8">
          <p className="text-zinc-100">
            YUGORA VENTURES AND TECHNOLOGIES LLP (LLPIN: ADA-5237) (&quot;Yugora&quot;,
            &quot;Playify&quot;, &quot;we&quot;, &quot;us&quot;) operates the Playify mobile
            application and any associated website (the &quot;Platform&quot;), which lets users
            discover and book sports turfs, arenas, gyms and related facilities
            (&quot;Venues&quot;), join matches and Tournaments and connect with other players, and
            lets Venue owners (&quot;Owners&quot;) list and manage their Venues.
          </p>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">1. Introduction</h2>
            <p>
              This Privacy Policy explains what personal data we collect, why, how we use, share,
              store and protect it, and your rights under Indian law, including the Digital Personal
              Data Protection Act, 2023 (&quot;DPDP Act&quot;) and the rules made under it as they
              come into force, the Information Technology Act, 2000 and rules under it, and the
              Consumer Protection (E-Commerce) Rules, 2020.
            </p>
            <p>
              By creating an account or using the Platform you agree to this Policy. If you do not
              agree, please do not use the Platform.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">2. Definitions</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                &quot;You&quot; means any individual who uses the Platform, whether as a person
                booking a Venue or as an Owner.
              </li>
              <li>
                &quot;Personal Data&quot;, &quot;Data Fiduciary&quot;, &quot;Data Principal&quot;
                and &quot;Processing&quot; have the meanings given in the DPDP Act.
              </li>
              <li>
                YUGORA VENTURES AND TECHNOLOGIES LLP is the Data Fiduciary for the Platform; you
                are the Data Principal.
              </li>
            </ul>
          </section>

          <section className="space-y-3 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">3. Information We Collect</h2>
            <p>We collect only what is reasonably necessary to provide and improve the Platform.</p>

            <h3 className="font-bold text-[#1DB954]">Information You Provide</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Account details:</strong> name, email address,
                mobile number, date of birth, gender (optional) and profile photo.
              </li>
              <li>
                <strong className="text-white">Owner KYC and business details:</strong> business
                name, address, PAN, GSTIN, bank account/UPI details, Venue ownership or lease proof,
                Venue photographs and insurance details, collected for verification, settlements and
                tax compliance (including under our payment gateway&apos;s KYC norms).
              </li>
              <li>
                <strong className="text-white">Booking details:</strong> Venue, sport, date, time
                slot, number of players and special requests.
              </li>
              <li>
                <strong className="text-white">Social and gameplay information:</strong> profile
                and sports preferences, friend and group connections, chat messages, polls, media you
                share, Solo Queue and Tournament registrations, team rosters, scores and
                statistics.
              </li>
              <li>
                <strong className="text-white">AI feature inputs:</strong> goals, training or
                fitness details and prompts you enter when using AI features. These are optional.
              </li>
              <li>
                <strong className="text-white">Communications:</strong> messages to support,
                reviews, ratings, reports and feedback.
              </li>
            </ul>

            <h3 className="font-bold text-[#1DB954]">Information Collected Automatically</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Device information:</strong> device model, operating
                system, identifiers, app version, IP address and notification token.
              </li>
              <li>
                <strong className="text-white">Usage data:</strong> screens viewed, features used,
                searches, session duration, and crash or diagnostic logs.
              </li>
              <li>
                <strong className="text-white">Location:</strong> with your permission, approximate
                or precise device location to show nearby Venues and Solo Queue matches and to help
                verify check-in.
              </li>
              <li>
                <strong className="text-white">Access logs:</strong> QR scans and smart-lock entry
                events (time, booking ID and credential or device ID) for security and dispute
                resolution.
              </li>
              <li>
                Cookies and similar technologies on any web dashboard, for session management and
                analytics (see Section 11).
              </li>
            </ul>

            <h3 className="font-bold text-[#1DB954]">Information from Third Parties</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Payment status and transaction identifiers from Cashfree Payments. We do not receive
                or store your full card number, CVV or UPI PIN.
              </li>
              <li>Sign-in data from Google/Firebase if you choose to sign in that way.</li>
            </ul>

            <p>
              We do not intentionally collect sensitive data such as medical records, biometric data
              or religious or political beliefs. Please do not enter such information in open text
              fields (reviews, chat, support or AI prompts).
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">4. How We Use Your Information</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Create and manage your account and authenticate you.</li>
              <li>Process Bookings, payments, refunds and Owner settlements.</li>
              <li>
                Run Solo Queue, Find Nearby Players, communities, chat, Tournaments, scoreboards
                and leaderboards.
              </li>
              <li>
                Provide AI features and personalise recommendations (nearby Venues, preferred
                sports).
              </li>
              <li>
                Send booking confirmations, reminders and service notifications by SMS, email, push
                and WhatsApp.
              </li>
              <li>Provide customer support and resolve complaints and disputes.</li>
              <li>
                Detect, investigate and prevent fraud, abuse, cheating and security incidents.
              </li>
              <li>
                Comply with law, regulatory requests and lawful orders (including CERT-In
                directions and Sections 69/69A of the IT Act).
              </li>
              <li>
                Send promotional messages only where you have opted in; you can opt out at any
                time.
              </li>
              <li>
                Internal analytics, product improvement and research, using aggregated or
                de-identified data where possible.
              </li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">5. Legal Basis and Consent</h2>
            <p>
              We process your Personal Data on the basis of your free, specific, informed consent
              given clearly at the point of collection (for example on a consent screen before
              registration or when you enable location, notifications or AI features), or where the
              law permits processing without consent, such as to fulfil a Booking you requested, to
              comply with law, or to respond to a medical or safety emergency.
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Consent to optional features and marketing is separate from accepting the Terms.</li>
              <li>
                You can withdraw consent at any time in the app settings or by writing to us;
                withdrawing is as easy as giving consent.
              </li>
              <li>
                Withdrawal does not affect processing already done and may make some features
                unavailable.
              </li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">6. Sharing and Disclosure</h2>
            <p>We do not sell your Personal Data. We share it only as follows:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Venue Owners:</strong> your name, contact number and
                booking details needed to honour your reservation. Owners receive this as
                independent Data Fiduciaries and may use it only to fulfil the Booking.
              </li>
              <li>
                <strong className="text-white">Other users:</strong> limited profile information
                you choose to make visible; team rosters to the Tournament Organizer; match
                participants in Solo Queue (name/profile as shown in the app). We do not show your
                precise location to other users.
              </li>
              <li>
                <strong className="text-white">Payments:</strong> Cashfree Payments, an
                RBI-authorised payment aggregator, for payments, refunds and settlements. Card/UPI
                credentials are handled by Cashfree Payments and are not stored on our servers.
              </li>
              <li>
                <strong className="text-white">Service providers acting on our behalf:</strong>{' '}
                Supabase (database and authentication), Railway and Vercel (hosting), Google
                Firebase (authentication, push notifications and related services), Google Maps
                (location services), WhatsApp Business (messaging), and providers of SMS/OTP
                delivery and AI services. Each is bound by contract and by its own security
                practices.
              </li>
              <li>
                <strong className="text-white">Authorities:</strong> where required by law, a valid
                court order, or a directive under the IT Act or CERT-In directions.
              </li>
              <li>
                <strong className="text-white">Business transfers:</strong> in a merger, acquisition
                or sale of assets, subject to equivalent privacy protection.
              </li>
              <li>With your consent for any other purpose.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">7. Data Storage and Security</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Your data is primarily stored on Supabase infrastructure and is encrypted at rest
                and in transit (TLS/HTTPS).
              </li>
              <li>
                We use Row-Level Security so that Users and Owners can access only their own data,
                along with role-based access controls, rate limiting and secure secret management.
              </li>
              <li>Owner KYC documents are kept in private storage with restricted access.</li>
            </ul>
            <p>
              Although we take reasonable technical and organisational measures, no method of
              transmission or storage is completely secure and we cannot guarantee absolute
              security.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">8. Data Retention</h2>
            <p>
              We keep Personal Data only as long as needed for the purposes in this Policy or as
              required by law. Our Data Retention Schedule sets out the periods for each category.
              Examples:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Financial and tax records: up to 8 years.</li>
              <li>Server and security logs: at least 180 days, as required by CERT-In directions.</li>
            </ul>
            <p>When no longer needed, data is deleted or irreversibly anonymised.</p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">9. Your Rights</h2>
            <p>Under the DPDP Act, 2023 you have the right to:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Access a summary of the Personal Data we hold about you, how it is processed and
                who it is shared with.
              </li>
              <li>Correct, complete or update your Personal Data.</li>
              <li>Request erasure of your Personal Data, subject to legal retention requirements.</li>
              <li>Withdraw consent at any time.</li>
              <li>
                Nominate another person to exercise these rights if you die or become incapacitated.
              </li>
              <li>
                Have your grievance addressed by us and, if unresolved, complain to the Data
                Protection Board of India.
              </li>
            </ul>
            <p>
              Exercise these rights through the in-app Privacy Settings (&quot;Download My
              Data&quot;, &quot;Delete My Account&quot;) or by writing to us from your registered
              email or phone number. We verify your identity first, acknowledge requests within 3
              working days and respond within 15 days. We may decline a request only where the law
              requires us to keep the data or the request is repeated or unfounded, and we will tell
              you why.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">10. Children</h2>
            <p>
              The Platform is for people aged 10 and over. We do not knowingly collect Personal
              Data from children under 10 and do not allow accounts for them. Where children under
              10 use Venue facilities under adult supervision, no account or data collection from
              the child is needed.
            </p>
            <p>
              Under the DPDP Act, a person under 18 is a &quot;child&quot;. For users aged 10 to 17:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                We process Personal Data only after obtaining verifiable consent from their parent or
                lawful guardian.
              </li>
              <li>
                The parent or guardian may exercise the child&apos;s rights under Section 9 on
                their behalf.
              </li>
              <li>
                We do not carry out tracking or behavioural monitoring, do not show targeted
                advertising, and do not process their data in any way likely to harm their
                well-being.
              </li>
              <li>
                Some features, such as Find Nearby Players, chat with people outside their friend
                list, location-based matching and AI features, may be restricted or unavailable.
              </li>
            </ul>
            <p>
              If a parent or guardian believes a child under 10 has an account, or that we hold a
              child&apos;s data without their consent, contact us and we will verify and delete it.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">11. Cookies and Tracking Technologies</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Any web dashboard may use cookies for session management, security and analytics.</li>
              <li>
                Non-essential and analytics cookies are used only with your consent through a cookie
                banner.
              </li>
              <li>You can also control cookies through your browser.</li>
              <li>
                The mobile apps do not use browser cookies; device identifiers are described in
                Section 3.
              </li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">12. Automated Processing and AI</h2>
            <p>
              We use automated processing to rank Venues, detect fraud and abuse, generate AI
              suggestions and build Tournament brackets. None of these decides anything with legal
              or similarly significant effect on you without a route to human review; you can ask
              us to have a person review any restriction placed on your account or payout. See the
              AI Use Policy.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">13. Third-Party Links and Services</h2>
            <p>
              The Platform may link to or integrate services such as Google Maps, Cashfree Payments
              and WhatsApp Business. This Policy does not apply to those services; please review
              their privacy policies.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">14. Cross-Border Data Transfer</h2>
            <p>
              Some providers (for example Google/Firebase, Railway, Vercel and AI or messaging
              providers) may process data on servers outside India. We:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Send only what is needed.</li>
              <li>Use providers under contractual security commitments.</li>
              <li>Comply with any restrictions notified by the Government of India.</li>
              <li>Where feasible, keep our primary database in India (Mumbai).</li>
            </ul>
            <p>
              You can limit such transfers by turning off optional features such as AI and
              location.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">15. Data Breach Notification</h2>
            <p>
              If a personal data breach occurs, we will notify affected Users and the Data Protection
              Board of India as required by the DPDP Act and Rules, and report reportable cyber
              incidents to CERT-In within 6 hours as required by the CERT-In Directions, 2022.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">16. Changes to This Policy</h2>
            <p>
              We may update this Policy to reflect changes in practice or law. We will notify
              material changes in the app or by email before they apply and update the &quot;Last
              Updated&quot; date.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="text-lg font-bold text-white">17. Governing Law</h2>
            <p>
              This Policy is governed by the laws of India. Subject to your statutory rights, the
              courts at Pune, Maharashtra have exclusive jurisdiction.
            </p>
          </section>

          <div className="rounded-2xl border border-white/10 bg-[#0b0e0c] p-5 text-xs text-zinc-300">
            <p className="font-bold text-white">YUGORA VENTURES AND TECHNOLOGIES LLP</p>
            <p className="mt-1">LLPIN: ADA-5237</p>
            <p className="mt-1">
              Registered Office: F 301, Varad Tanusha, FL No 402, S No 36/1/3/1, Aryan Complex, Nr
              Canara, Dhayari, Pune, Haveli, Maharashtra, India - 411041
            </p>
          </div>

          <p className="border-t border-white/10 pt-4 text-xs text-zinc-400">
            &copy; 2026 YUGORA VENTURES AND TECHNOLOGIES LLP. Playify is a brand of YUGORA VENTURES
            AND TECHNOLOGIES LLP.
          </p>
        </article>
      </div>
    </div>
  );
}
