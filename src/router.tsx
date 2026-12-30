/**
 * Application router and top-level route components.
 *
 * Route hierarchy:
 *   /             → RedirectToLocale (browser locale detection + redirect)
 *   /:locale      → LocaleRoute (validates prefix, provides RootLayout)
 *     index       → HomePage
 *     terms       → LegalPageWrapper (terms of service)
 *     privacy     → LegalPageWrapper (privacy policy)
 *     *           → NotFoundPage (within locale shell)
 *   *             → NotFoundPage (outside locale shell, uses fallback locale)
 *
 * Constraint: no business logic here — pages are thin wrappers.
 */
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
  Navigate,
  Outlet,
} from "react-router-dom";
import { ErrorBoundary } from "./core/components/layout/ErrorBoundary";
import { RootLayout } from "./core/components/layout/RootLayout";
import { LoadingSpinner } from "./core/components/ui/LoadingSpinner";
import {
  getInitialLocale,
  setLocaleCookie,
  getLocaleHref,
  isLocalePrefix,
  switchLocalePath,
  toSupportedLocale,
  FALLBACK_LOCALE,
} from "./core/lib/locale";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

// Legal pages pull in react-markdown/remark-gfm/rehype-sanitize. Lazy-loading keeps
// them out of the initial route graph so the home route doesn't pay for them.
const LegalPageWrapper = React.lazy(() =>
  import("./pages/LegalPageWrapper").then((module) => ({ default: module.LegalPageWrapper }))
);

function RedirectToLocale() {
  const initialLocale = React.useMemo(() => getInitialLocale(), []);
  return <Navigate to={getLocaleHref(initialLocale)} replace />;
}

function LocaleRoute() {
  const { locale } = useParams<{ locale: string }>();
  const location = useLocation();

  const supportedLocale = toSupportedLocale(locale);
  const shouldRedirect = !isLocalePrefix(locale);

  React.useEffect(() => {
    if (shouldRedirect) return;

    setLocaleCookie(supportedLocale);
  }, [shouldRedirect, supportedLocale]);

  if (shouldRedirect) {
    const newPath = switchLocalePath(location.pathname, supportedLocale);
    return <Navigate to={`${newPath}${location.search}${location.hash}`} replace />;
  }

  return (
    <RootLayout resolvedLocale={supportedLocale}>
      <Outlet />
    </RootLayout>
  );
}

export function MainApp() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<RedirectToLocale />} />
          <Route path="/:locale" element={<LocaleRoute />}>
            <Route index element={<HomePage />} />
            <Route
              path="terms"
              element={
                <React.Suspense fallback={<LoadingSpinner />}>
                  <LegalPageWrapper variant="terms" />
                </React.Suspense>
              }
            />
            <Route
              path="privacy"
              element={
                <React.Suspense fallback={<LoadingSpinner />}>
                  <LegalPageWrapper variant="privacy" />
                </React.Suspense>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage locale={FALLBACK_LOCALE} />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
