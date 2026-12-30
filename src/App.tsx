import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";

import { Navbar, Hero } from "./components";
import EcosystemPortfolio, {
  TLayerKey,
} from "./components/sections/EcosystemPortfolio";
import { config } from "./constants/config";

const ScrollEcosystemScene = lazy(
  () => import("./components/canvas/ScrollEcosystemScene")
);

const App = () => {
  const [openLayer, setOpenLayer] = useState<TLayerKey | null>(null);

  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && config.html.description) {
      metaDesc.setAttribute("content", config.html.description);
    }
  }, []);

  const handleOpenLayer = (sectionId: string) => {
    setOpenLayer(sectionId as TLayerKey);
    window.setTimeout(() => {
      document
        .getElementById("ecosystem")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  return (
    <BrowserRouter>
      <div className="bg-primary relative min-h-screen overflow-x-clip">
        {/* Global scroll-driven 3D analytics graph backdrop */}
        <Suspense fallback={null}>
          <ScrollEcosystemScene />
        </Suspense>

        {/* Subtle editorial left-to-right readability veil so foreground text stays crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-r from-primary/90 via-primary/58 to-primary/28"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-gold"
        >
          Skip to main content
        </a>

        <div className="relative z-10">
          <Navbar
            activeSection={openLayer}
            onSelectSection={handleOpenLayer}
          />
          <Hero onOpenSection={handleOpenLayer} />

          <main id="main-content">
            <EcosystemPortfolio
              openLayer={openLayer}
              onChangeLayer={setOpenLayer}
            />
          </main>

          <footer className="border-t border-outline-warm/30 bg-primary/70 px-5 py-8 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
                <p className="font-serif text-[17px] font-semibold text-cream">
                  {config.html.fullName}
                </p>
                <span className="font-mono text-[11px] text-secondary">
                  {config.html.role}
                </span>
              </div>
              <p className="text-[12px] text-secondary">
                {config.html.tagline}
              </p>
            </div>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
