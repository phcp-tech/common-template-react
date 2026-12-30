/**
 * RootLayout — client-side application shell.
 * Layer: core/components/layout — owns ThemeContext, Header, and Footer.
 * Constraint: must NOT import from features/ or pages/.
 */
import React from "react";
import { useLocation } from "react-router-dom";
import { ThemeContext, useTheme } from "common-library-react/theme";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { messages, FALLBACK_LOCALE } from "../../i18n";
import type { Locale } from "../../types/locale";

interface RootLayoutProps {
  children: React.ReactNode;
  resolvedLocale: Locale;
}

export function RootLayout({ children, resolvedLocale }: RootLayoutProps) {
  const theme = useTheme();
  const location = useLocation();

  // Keep <html lang> in step with the active locale for screen readers and search engines.
  React.useEffect(() => {
    document.documentElement.lang = resolvedLocale;
  }, [resolvedLocale]);

  const isLegalPath =
    location.pathname.includes("/terms") || location.pathname.includes("/privacy");
  const currentPage = isLegalPath ? "other" : "home";

  const t = messages[resolvedLocale] || messages[FALLBACK_LOCALE];

  return (
    <ThemeContext.Provider value={theme}>
      <div className="relative min-h-screen bg-paper text-ink">
        <Header
          activeLocale={resolvedLocale}
          isDarkMode={theme.isDarkMode}
          setIsDarkMode={theme.setIsDarkMode}
          currentPage={currentPage}
        />
        {children}
        <Footer footerText={t.footer} activeLocale={resolvedLocale} />
      </div>
    </ThemeContext.Provider>
  );
}
