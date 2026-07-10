import { SiteContainer } from "./PageShell";

type SiteHeaderProps = {
  variant?: "dark" | "light";
};

export function SiteHeader({ variant = "light" }: SiteHeaderProps) {
  return (
    <header className={`site-header site-header-${variant}`}>
      <SiteContainer className="site-header-inner">
        <a className="brand" href="/" aria-label="Carlton Street Works home">
          Carlton Street Works
        </a>
        <nav aria-label="Primary navigation">
          <a href="/#about">About</a>
          <a href="/#ventures">Ventures</a>
          <a href="/#philosophy">Philosophy</a>
        </nav>
      </SiteContainer>
    </header>
  );
}
