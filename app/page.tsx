import { PageShell, SiteContainer } from "./components/PageShell";
import { SiteHeader } from "./components/SiteHeader";

type FocusIconName = "ai" | "architecture" | "systems" | "spark";

type FocusArea = {
  name: string;
  description: string;
  icon: FocusIconName;
  status: string;
};

const focusAreas = [
  {
    name: "AI software",
    description: "Practical AI products, agents, and workflow automation.",
    icon: "ai",
    status: "Build focus",
  },
  {
    name: "Elegant architecture",
    description: "Clear system boundaries, durable foundations, and thoughtful technical direction.",
    icon: "architecture",
    status: "Design focus",
  },
  {
    name: "Software delivery",
    description: "Reliable web applications, integrations, and internal tools built with care.",
    icon: "systems",
    status: "Delivery focus",
  },
  {
    name: "Product thinking",
    description: "Focused discovery, fast iteration, and pragmatic choices that serve the work.",
    icon: "spark",
    status: "Product focus",
  },
] satisfies FocusArea[];

const philosophy = [
  "Build useful AI software.",
  "Design elegant architecture.",
  "Keep systems understandable.",
  "Ship with care.",
];

function FocusIcon({ name }: { name: FocusIconName }) {
  if (name === "ai") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 46V18h28v28H18Z" />
        <path d="M26 46v8M38 46v8M26 10v8M38 10v8M46 26h8M46 38h8M10 26h8M10 38h8" />
        <path d="M25 39l4-14 4 14M27 34h4M38 25v14" />
      </svg>
    );
  }

  if (name === "architecture") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M14 52h36" />
        <path d="M18 52V24l14-10 14 10v28" />
        <path d="M26 52V36h12v16" />
        <path d="M22 28h20" />
      </svg>
    );
  }

  if (name === "systems") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 18h16v16H16z" />
        <path d="M36 30h12v12H36z" />
        <path d="M20 46h18" />
        <path d="M32 26h10v4" />
        <path d="M26 34v12" />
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
          <p>An AI and software company building useful systems with elegant architecture.</p>
        </SiteContainer>
      </section>

      <section id="about" className="about section-pad" aria-labelledby="about-title">
        <SiteContainer className="editorial">
          <h2 id="about-title" className="sr-only">
            About Carlton Street Works
          </h2>
          <p>
            Carlton Street Works designs and builds AI-focused software with
            practical engineering, clear architecture, and careful delivery.
          </p>
          <a className="text-link" href="#philosophy">
            More about us <span aria-hidden="true">-&gt;</span>
          </a>
        </SiteContainer>
      </section>

      <section
        id="focus"
        className="companies section-pad"
        aria-labelledby="focus-title"
      >
        <SiteContainer className="section-heading">
          <p>Our focus</p>
          <h2 id="focus-title">AI software shaped by careful product and system design.</h2>
        </SiteContainer>

        <SiteContainer className="company-grid">
          {focusAreas.map((area) => (
            <article className="company-card" key={area.name}>
              <div className="logo-frame">
                <span className="company-icon">
                  <FocusIcon name={area.icon} />
                </span>
              </div>
              <div>
                <h3>{area.name}</h3>
                <p>{area.description}</p>
              </div>
              <span className="company-status">{area.status}</span>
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
            <h2>Focus</h2>
            <span>AI software</span>
            <span>Elegant architecture</span>
            <span>Software delivery</span>
            <span>Product thinking</span>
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
