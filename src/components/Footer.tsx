import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="font-heading text-xs font-bold text-primary-foreground">SA</span>
            </div>
            <span className="font-heading text-base font-semibold text-foreground">
              Sadir Animation
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {["Home", "Menu", "Models", "Workplace", "Contact"].map((item) => (
              <Link
                key={item}
                to={`/${item === "Home" ? "" : item.toLowerCase()}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 Sadir Animation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
