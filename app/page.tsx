import { PageShell, SiteContainer } from "./components/PageShell";
import { SiteHeader } from "./components/SiteHeader";

type VentureIconName = "ai" | "paw" | "capital" | "spark";

type Venture = {
  name: string;
  description: string;
  icon: VentureIconName;
  status: string;
};

const ventures = [
  {
    name: "AJR Lewis",
    description: "AI architecture, advisory, and delivery.",
    icon: "ai",
    status: "Trading line",
  },
  {
    name: "W4lkies",
    description: "Dog walking and dependable local pet care.",
    icon: "paw",
    status: "Trading line",
  },
  {
    name: "CSW Capital",
    description: "Long-term allocation of retained company profits.",
    icon: "capital",
    status: "In planning",
  },
  {
    name: "Future Ventures",
    description: "New ideas developed patiently under CSW.",
    icon: "spark",
    status: "In formation",
  },
] satisfies Venture[];

const philosophy = [
  "Build carefully for the long term.",
  "Respect craftsmanship.",
  "Own patiently.",
  "Operate simply.",
];

function VentureIcon({ name }: { name: VentureIconName }) {
  if (name === "ai") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 46V18h28v28H18Z" />
        <path d="M26 46v8M38 46v8M26 10v8M38 10v8M46 26h8M46 38h8M10 26h8M10 38h8" />
        <path d="M25 39l4-14 4 14M27 34h4M38 25v14" />
      </svg>
    );
  }

  if (name === "paw") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M21 27c-3 0-5-3-5-7s2-7 5-7 5 3 5 7-2 7-5 7Z" />
        <path d="M43 27c-3 0-5-3-5-7s2-7 5-7 5 3 5 7-2 7-5 7Z" />
        <path d="M32 25c-3 0-5-3-5-7s2-7 5-7 5 3 5 7-2 7-5 7Z" />
        <path d="M22 44c0-7 5-13 10-13s10 6 10 13c0 5-4 8-10 8s-10-3-10-8Z" />
      </svg>
    );
  }

  if (name === "capital") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 52h40" />
        <path d="M18 44V28" />
        <path d="M32 44V18" />
        <path d="M46 44V10" />
        <path d="M16 24l14-10 14 8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 8l4 16 16 4-16 4-4 16-4-16-16-4 16-4 4-16Z" />
      <path d="M48 42l2 7 6 2-6 2-2 7-2-7-6-2 6-2 2-7Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <PageShell>
      <section className="hero" aria-labelledby="hero-title">
        <SiteHeader variant="dark" />

        <SiteContainer className="hero-copy">
          <h1 id="hero-title">
            <span>Carlton</span>
            <span>Street</span>
            <span>Works</span>
          </h1>
          <p>A family-owned company building useful ventures for the long term.</p>
        </SiteContainer>
      </section>

      <section id="about" className="about section-pad" aria-labelledby="about-title">
        <SiteContainer className="editorial">
          <h2 id="about-title" className="sr-only">
            About Carlton Street Works
          </h2>
          <p>
            Inspired by Edinburgh&apos;s New Town, Carlton Street Works operates
            practical trading lines and develops them with care.
          </p>
          <a className="text-link" href="#philosophy">
            More about us <span aria-hidden="true">-&gt;</span>
          </a>
        </SiteContainer>
      </section>

      <section
        id="ventures"
        className="companies section-pad"
        aria-labelledby="ventures-title"
      >
        <SiteContainer className="section-heading">
          <p>Our ventures</p>
          <h2 id="ventures-title">One company, several focused lines of work.</h2>
        </SiteContainer>

        <SiteContainer className="company-grid">
          {ventures.map((venture) => (
            <article className="company-card" key={venture.name}>
              <div className="logo-frame">
                <span className="company-icon">
                  <VentureIcon name={venture.icon} />
                </span>
              </div>
              <div>
                <h3>{venture.name}</h3>
                <p>{venture.description}</p>
              </div>
              <span className="company-status">{venture.status}</span>
            </article>
          ))}
        </SiteContainer>
      </section>

      <section
        id="philosophy"
        className="philosophy-band"
        aria-labelledby="philosophy-title"
      >
        <h2 id="philosophy-title" className="sr-only">
          Philosophy
        </h2>
        <SiteContainer className="philosophy-grid">
          {philosophy.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </SiteContainer>
      </section>

      <footer className="footer">
        <SiteContainer className="footer-grid">
          <div>
            <h2>Carlton Street Works Ltd</h2>
            <p>Registered in England &amp; Wales</p>
            <p>Company No. 15223125</p>
          </div>
          <div>
            <h2>Ventures</h2>
            <span>AJR Lewis</span>
            <span>W4lkies</span>
            <span>CSW Capital</span>
            <span>Future Ventures</span>
          </div>
          <div>
            <h2>Contact</h2>
            <a href="mailto:hello@carltonstreetworks.com">
              hello@carltonstreetworks.com
            </a>
          </div>
        </SiteContainer>
        <SiteContainer className="footer-bottom">
          <p>© Carlton Street Works Ltd. All rights reserved.</p>
          <p>
            <a href="/privacy">Privacy</a> / <a href="/terms">Terms</a>
          </p>
        </SiteContainer>
      </footer>
    </PageShell>
  );
}
