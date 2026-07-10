import { PageShell, SiteContainer } from "../components/PageShell";
import { SiteHeader } from "../components/SiteHeader";

export const metadata = {
  title: "Privacy Policy | Carlton Street Works Ltd",
  description:
    "Privacy policy for Carlton Street Works Ltd, covering how we handle personal information.",
};

export default function PrivacyPage() {
  return (
    <PageShell className="legal-page">
      <SiteHeader />
      <SiteContainer>
        <article className="legal-content">
          <p className="legal-eyebrow">Privacy policy</p>
          <h1>How we handle personal information.</h1>
          <p className="legal-updated">Last updated: 10 July 2026</p>

        <section>
          <h2>Who we are</h2>
          <p>
            Carlton Street Works Ltd is a company registered in England and
            Wales. Company number: 15223125.
          </p>
          <p>
            For privacy questions, email{" "}
            <a href="mailto:hello@carltonstreetworks.com">
              hello@carltonstreetworks.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p>
            We only collect information needed to run our business. This may
            include your name, email address, phone number, company details,
            project details, billing details, and messages you send us.
          </p>
          <p>
            We do not intentionally collect special category data through this
            website.
          </p>
        </section>

        <section>
          <h2>How we use it</h2>
          <p>We use personal information to:</p>
          <ul>
            <li>reply to enquiries;</li>
            <li>provide and manage services;</li>
            <li>prepare proposals, invoices, and business records;</li>
            <li>meet legal, tax, accounting, and insurance obligations;</li>
            <li>protect our business and resolve disputes.</li>
          </ul>
        </section>

        <section>
          <h2>Lawful bases</h2>
          <p>
            We process personal information where it is necessary for a contract,
            to comply with legal obligations, for our legitimate business
            interests, or where you have given consent.
          </p>
        </section>

        <section>
          <h2>Sharing information</h2>
          <p>
            We may share information with professional advisers, accountants,
            insurers, banks, payment providers, IT providers, and public
            authorities where required. We do not sell personal information.
          </p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p>
            We keep personal information only as long as needed for the purpose
            it was collected, including legal, tax, accounting, and dispute
            requirements.
          </p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>
            You may have rights to access, correct, delete, restrict, or object
            to our use of your personal information. You may also have a right to
            data portability or to withdraw consent where consent is the basis
            for processing.
          </p>
          <p>
            You can complain to the Information Commissioner&apos;s Office at{" "}
            <a href="https://ico.org.uk" target="_blank" rel="noreferrer">
              ico.org.uk
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Cookies</h2>
          <p>
            This website does not currently use analytics, advertising, or
            tracking cookies. If that changes, we will update this policy and
            provide any required cookie controls.
          </p>
        </section>
        </article>
      </SiteContainer>
    </PageShell>
  );
}
