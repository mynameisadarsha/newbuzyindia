import { useEffect } from 'react';
import { BrowserRouter, Navigate, useLocation, useRoutes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServiceSeoPage from './pages/ServiceSeoPage';
import { DEDICATED_SERVICES } from './data/servicesData';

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

function AppRoutes() {
  return useRoutes([
    { path: '/', element: <HomePage /> },
    ...DEDICATED_SERVICES.map((service) => ({
      path: service.slug,
      element: <ServiceSeoPage service={service} />,
    })),
    { path: '*', element: <Navigate to="/" replace /> },
  ]);
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
