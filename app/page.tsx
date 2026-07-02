import Image from "next/image";

const companies = [
  {
    name: "AJR Lewis",
    description: "Enterprise AI Architecture",
    href: "https://ajrlewis.com",
    cta: "Visit site",
    logo: "/logos/ajr-lewis.svg",
    alt: "AJR Lewis official logo",
  },
  {
    name: "W4lkies",
    description: "Premium Dog Walking",
    href: "https://w4lkies.com",
    cta: "Visit site",
    logo: "/logos/w4lkies.svg",
    alt: "W4lkies official logo",
  },
];

const philosophy = [
  "Build carefully for the long term.",
  "Respect craftsmanship.",
  "Own patiently.",
  "Operate simply.",
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="ashlar" aria-hidden="true">
          <span className="block block-a" />
          <span className="block block-b" />
          <span className="block block-c" />
          <span className="block block-d" />
          <span className="block block-e" />
          <span className="doorway" />
          <span className="fanlight" />
          <span className="pilaster pilaster-left" />
          <span className="pilaster pilaster-right" />
        </div>

        <header className="site-header">
          <a className="brand" href="#hero-title" aria-label="Carlton Street Works home">
            Carlton Street Works
          </a>
          <nav aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#companies">Companies</a>
            <a href="#philosophy">Philosophy</a>
          </nav>
        </header>

        <div className="hero-copy">
          <h1 id="hero-title">
            <span>Carlton</span>
            <span>Street</span>
            <span>Works</span>
          </h1>
          <p>A collection of independent businesses built for the long term.</p>
        </div>
      </section>

      <section id="about" className="about section-pad" aria-labelledby="about-title">
        <div className="editorial">
          <h2 id="about-title" className="sr-only">
            About Carlton Street Works
          </h2>
          <p>
            Inspired by Edinburgh&apos;s New Town, Carlton Street Works builds
            and owns businesses designed to endure.
          </p>
          <a className="text-link" href="#philosophy">
            More about us <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </section>

      <section
        id="companies"
        className="companies section-pad"
        aria-labelledby="companies-title"
      >
        <div className="section-heading">
          <p>Our companies</p>
          <h2 id="companies-title">Built with care, operated with patience.</h2>
        </div>

        <div className="company-grid">
          {companies.map((company) => (
            <article className="company-card" key={company.name}>
              <div className="logo-frame">
                <Image
                  src={company.logo}
                  alt={company.alt}
                  width={176}
                  height={88}
                  className="company-logo"
                />
              </div>
              <div>
                <h3>{company.name}</h3>
                <p>{company.description}</p>
              </div>
              <a href={company.href} target="_blank" rel="noreferrer">
                {company.cta} <span aria-hidden="true">-&gt;</span>
              </a>
            </article>
          ))}

          <article className="company-card future-card">
            <div className="door-illustration" aria-hidden="true">
              <span className="arch" />
              <span className="door-panel panel-left" />
              <span className="door-panel panel-right" />
              <span className="step" />
            </div>
            <div>
              <h3>Future Ventures</h3>
              <p>New ideas.</p>
            </div>
            <a href="mailto:hello@carltonstreetworks.com">
              Learn more <span aria-hidden="true">-&gt;</span>
            </a>
          </article>
        </div>
      </section>

      <section
        id="philosophy"
        className="philosophy-band"
        aria-labelledby="philosophy-title"
      >
        <h2 id="philosophy-title" className="sr-only">
          Philosophy
        </h2>
        <div className="philosophy-grid">
          {philosophy.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h2>Carlton Street Works Ltd</h2>
            <p>Registered in England &amp; Wales</p>
            <p>Company No. 15223125</p>
          </div>
          <div>
            <h2>Companies</h2>
            <a href="https://ajrlewis.com">AJR Lewis</a>
            <a href="https://w4lkies.com">W4lkies</a>
          </div>
          <div>
            <h2>Contact</h2>
            <a href="mailto:hello@carltonstreetworks.com">
              hello@carltonstreetworks.com
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© Carlton Street Works Ltd. All rights reserved.</p>
          <p>
            <a href="#">Privacy</a> / <a href="#">Terms</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
