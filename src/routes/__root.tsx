import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { I18nProvider, useI18n } from "../lib/i18n";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  const { t } = useI18n();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-heading text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.contact === "Контакты" ? "Страница не найдена" : t.contact === "Aloqa" ? "Sahifa topilmadi" : "Page not found"}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.contact === "Контакты"
            ? "Страница, которую вы ищете, не существует или была перемещена."
            : t.contact === "Aloqa"
              ? "Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan."
              : "The page you're looking for doesn't exist or has been moved."}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/20"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sadir Animation — 3D Models • Animation • Video Production" },
      { name: "description", content: "Professional creative studio specializing in 3D furniture modeling, animation production, game assets, and cinematic video editing." },
      { property: "og:title", content: "Sadir Animation — 3D Models • Animation • Video Production" },
      { property: "og:description", content: "Professional creative studio specializing in 3D furniture modeling, animation production, game assets, and cinematic video editing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Sadir Animation — 3D Models • Animation • Video Production" },
      { name: "twitter:description", content: "Professional creative studio specializing in 3D furniture modeling, animation production, game assets, and cinematic video editing." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/eda19837-d4de-4ee6-a6e3-a4c9018fb06c" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/eda19837-d4de-4ee6-a6e3-a4c9018fb06c" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundWrapper,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <I18nProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </I18nProvider>
  );
}

function NotFoundWrapper() {
  return (
    <I18nProvider>
      <NotFoundComponent />
    </I18nProvider>
  );
}
