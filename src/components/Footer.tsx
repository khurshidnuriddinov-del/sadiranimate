import { Link } from "@tanstack/react-router";
import { useI18n } from "../lib/i18n";

export function Footer() {
  const { t } = useI18n();

  const links = [
    { label: t.home, to: "/" },
    { label: t.services, to: "/menu" },
    { label: t.models, to: "/models" },
    { label: t.contact, to: "/contact" },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-base font-semibold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-body)' }}>
              SADIR <span className="font-bold">ANIMATION</span>
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {links.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">{t.allRights}</p>
        </div>
      </div>
    </footer>
  );
}
