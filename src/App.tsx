import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/react";

function SafeSpeedInsights() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    try {
      // Check if we are inside an iframe
      const inIframe = window.self !== window.top;
      
      // Check if we are in development or in our sandbox/preview envs
      const isDevOrPreview =
        window.location.hostname.includes("localhost") ||
        window.location.hostname.includes("127.0.0.1") ||
        window.location.hostname.includes("ais-dev") ||
        window.location.hostname.includes("ais-pre");

      if (!inIframe && !isDevOrPreview) {
        setShouldRender(true);
      }
    } catch (e) {
      // Accessing window.top can throw a SecurityError in strict cross-origin iframes.
      // If it throws, we are definitely inside a cross-origin iframe, so disable Speed Insights safely.
      console.warn("SpeedInsights: Running inside a sandboxed/cross-origin iframe. Analytics are safely disabled in this view.");
    }
  }, []);

  if (!shouldRender) return null;

  return <SpeedInsights />;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-bg text-text-primary selection:bg-[#89AACC]/30 antialiased overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Navigational floating layer */}
            <Navbar />

            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden -z-30">
              <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(78,133,191,0.12)_0%,transparent_70%)] rounded-full gpu-accelerated" />
              <div className="absolute bottom-[20%] right-[-10%] w-[50vw] h-[50vw] bg-[radial-gradient(circle,rgba(137,170,204,0.08)_0%,transparent_70%)] rounded-full gpu-accelerated" />
            </div>

            {/* Side Badges customized for Mohammed Almarzooq */}
            <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-32 text-[10px] text-muted tracking-[0.25em] font-medium z-40 select-none pointer-events-none opacity-60">
              <div className="rotate-[-90deg] origin-left whitespace-nowrap">MOHAMMED ALMARZOOQ</div>
              <div className="rotate-[-90deg] origin-left whitespace-nowrap">EST. 2026</div>
            </div>
            
            <div className="fixed right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-32 text-[10px] text-muted tracking-[0.25em] font-medium z-40 select-none pointer-events-none opacity-60">
              <div className="rotate-[90deg] origin-right whitespace-nowrap">AVAILABLE FOR PROJECTS</div>
              <div className="rotate-[90deg] origin-right whitespace-nowrap">SAUDI ARABIA</div>
            </div>

            {/* Main Landing Section */}
            <Hero />

            {/* Footer Section */}
            <Footer onBackToTopClick={scrollToTop} />
          </motion.div>
        )}
      </AnimatePresence>
      <SafeSpeedInsights />
    </main>
  );
}
