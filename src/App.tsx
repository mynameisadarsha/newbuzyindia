import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, useLocation, useRoutes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './pages/ArticlePage';
import StudioPage from './pages/StudioPage';
import SavedPage from './pages/SavedPage';
import IndiaTrendsPage from './pages/IndiaTrendsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

const GA_MEASUREMENT_ID = 'G-NNJ6QZM76Y';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function AnalyticsTracker() {
  const { pathname, search } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', {
          send_to: GA_MEASUREMENT_ID,
          page_path: pathname + search,
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  return null;
}

function AppRoutes() {
  return useRoutes([
    { path: '/', element: <HomePage /> },
    { path: '/category/:category', element: <CategoryPage /> },
    { path: '/article/:slug', element: <ArticlePage /> },
    { path: '/studio', element: <StudioPage /> },
    { path: '/saved', element: <SavedPage /> },
    { path: '/india-trends', element: <IndiaTrendsPage /> },
    { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
    { path: '/terms-of-service', element: <TermsPage /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ]);
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AnalyticsTracker />
          <div className="min-h-screen flex flex-col bg-[#faf9f6] text-[#141413]">
            <Navbar />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
