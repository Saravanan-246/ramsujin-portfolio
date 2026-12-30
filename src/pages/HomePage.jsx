import { Component, lazy, Suspense } from "react";
import Hero from "../components/hero/Hero";
import ManifestoBand from "../components/home/ManifestoBand";

// Defer the heaviest below-the-fold band so Hero paints without waiting on its bundle.
const ShowcaseWall = lazy(() => import("../components/home/ShowcaseWall"));

class SectionErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? (this.props.fallback ?? null) : this.props.children;
  }
}

function SectionFallback({ label, minHeight = "60vh" }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={`Loading ${label}`}
      style={{ minHeight }}
    />
  );
}

export default function HomePage({ heroReady = true }) {
  return (
    <main id="main-content">
      <Hero ready={heroReady} />
      <ManifestoBand />

      <SectionErrorBoundary
        fallback={
          <section
            aria-label="Showcase unavailable"
            style={{ padding: "4rem 1.5rem", textAlign: "center" }}
          >
            <p>Couldn&apos;t load the showcase right now. Refresh the page to try again.</p>
          </section>
        }
      >
        <Suspense fallback={<SectionFallback label="showcase" minHeight="60vh" />}>
          <ShowcaseWall />
        </Suspense>
      </SectionErrorBoundary>
    </main>
  );
}