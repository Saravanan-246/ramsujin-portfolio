import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import RouteFallback from "./components/ui/RouteFallback";
import Preloader from "./components/ui/Preloader";
import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import PageTransition from "./components/ui/PageTransition";

const HomePage = lazy(() => import("./pages/HomePage"));
const JourneyPage = lazy(() => import("./pages/JourneyPage"));
const MythPage = lazy(() => import("./pages/MythPage"));
const TrainingPage = lazy(() => import("./pages/TrainingPage"));
const HonorsPage = lazy(() => import("./pages/HonorsPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

gsap.registerPlugin(ScrollTrigger);

const skipPreloader = () =>
  typeof window !== "undefined" &&
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

export default function App() {
  const location = useLocation();
  const [heroReady, setHeroReady] = useState(skipPreloader);
  const [preloaderDone, setPreloaderDone] = useState(skipPreloader);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenisRef.current = null; };
  }, []);

  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [location.pathname]);

  useEffect(() => {
    const lock = !preloaderDone || lightboxOpen;
    if (lock) lenisRef.current?.stop(); else lenisRef.current?.start();
    document.body.style.overflow = lock ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [preloaderDone, lightboxOpen]);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 0.9 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen w-full overflow-x-clip bg-white text-[#0A0A0A] selection:bg-[#D31027] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#D31027] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-white"
        >
          Skip to content
        </a>
        {!preloaderDone && (
          <Preloader onRevealStart={() => setHeroReady(true)} onComplete={() => setPreloaderDone(true)} />
        )}
        <Navbar />
        <main id="main-content">
          <Suspense fallback={<RouteFallback />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><HomePage heroReady={heroReady} onNavigate={scrollToSection} /></PageTransition>} />
                <Route path="/journey" element={<PageTransition><JourneyPage /></PageTransition>} />
                <Route path="/myth" element={<PageTransition><MythPage /></PageTransition>} />
                <Route path="/training" element={<PageTransition><TrainingPage /></PageTransition>} />
                <Route path="/honors" element={<PageTransition><HonorsPage /></PageTransition>} />
                <Route path="/gallery" element={<PageTransition><GalleryPage onOverlayChange={setLightboxOpen} /></PageTransition>} />
                <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
                <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
