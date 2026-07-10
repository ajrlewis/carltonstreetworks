import { PageShell, SiteContainer } from "../components/PageShell";
import { SiteHeader } from "../components/SiteHeader";

export const metadata = {
  title: "Terms | Carlton Street Works Ltd",
  description: "Website terms for Carlton Street Works Ltd.",
};

export default function TermsPage() {
  return (
    <PageShell className="legal-page">
      <SiteHeader />
      <SiteContainer>
        <article className="legal-content">
          <p className="legal-eyebrow">Terms</p>
          <h1>Website terms.</h1>
          <p className="legal-updated">Last updated: 10 July 2026</p>

        <section>
          <h2>About this website</h2>
          <p>
            This website is operated by Carlton Street Works Ltd, a company
            registered in England and Wales. Company number: 15223125.
          </p>
          <p>
            You can contact us at{" "}
            <a href="mailto:hello@carltonstreetworks.com">
              hello@carltonstreetworks.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Using this website</h2>
          <p>
            You may use this website for lawful purposes only. You must not
            misuse it, interfere with its security, or attempt to access systems
            or data without permission.
          </p>
        </section>

        <section>
          <h2>Information on this website</h2>
          <p>
            The content is provided for general information only. It is not
            legal, tax, financial, or professional advice, and it should not be
            relied on as such.
          </p>
        </section>

        <section>
          <h2>Intellectual property</h2>
          <p>
            Unless stated otherwise, the content, design, and materials on this
            website belong to Carlton Street Works Ltd or are used with
            permission. You may view and share links to this website, but you
            must not copy or reuse substantial parts without permission.
          </p>
        </section>

        <section>
          <h2>External links</h2>
          <p>
            This website may link to third-party websites. We are not responsible
            for their content, availability, or privacy practices.
          </p>
        </section>

        <section>
          <h2>Liability</h2>
          <p>
            We take reasonable care with this website, but we do not guarantee
            that it will always be available, accurate, complete, or free from
            errors. Nothing in these terms limits liability where it would be
            unlawful to do so.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            We may update this website and these terms from time to time. The
            latest version will be shown on this page.
          </p>
        </section>

        <section>
          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of England and Wales. The courts
            of England and Wales will have jurisdiction, subject to any mandatory
            consumer rights that apply.
          </p>
        </section>
        </article>
      </SiteContainer>
    </PageShell>
  );
}
