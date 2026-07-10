import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({ children, className = "" }: PageShellProps) {
  return <main className={`page-shell ${className}`}>{children}</main>;
}

export function SiteContainer({ children, className = "" }: PageShellProps) {
  return <div className={`site-container ${className}`}>{children}</div>;
}
