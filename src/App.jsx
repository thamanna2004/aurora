import React, { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { LocaleProvider } from './context/LocaleContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MotionProvider from './components/motion/MotionProvider';
import SkipToContent from './components/a11y/SkipToContent';
import { scrollToTop } from './lib/lenis';
import { useAnchorScroll } from './hooks/useAnchorScroll';

const Home = lazy(() => import('./pages/Home'));
const Suites = lazy(() => import('./pages/Suites'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Admin = lazy(() => import('./pages/Admin'));

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-luxury-cream" aria-hidden>
      <div className="w-8 h-8 border border-luxury-gold/40 border-t-luxury-gold rounded-full animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop(true);
  }, [pathname]);

  return null;
}

function AppContent() {
  useAnchorScroll();

  return (
    <MotionProvider>
      <div className="flex flex-col min-h-screen">
        <SkipToContent />
        <Navbar />

        <main id="main-content" className="flex-grow" tabIndex={-1}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/suites" element={<Suites />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionProvider>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <AppProvider>
        <Router>
          <ScrollToTop />
          <AppContent />
        </Router>
      </AppProvider>
    </LocaleProvider>
  );
}
