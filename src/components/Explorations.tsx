import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ArrowRight } from "lucide-react";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  const [activeItem, setActiveItem] = useState<{
    id: number;
    title: string;
    desc: string;
    img: string;
  } | null>(null);

  const items = [
    {
      id: 1,
      title: "Liquid Fluidity",
      desc: "Abstract procedural liquid metal simulations designed using Houdini and rendered with Redshift, exploring modern computational aesthetics.",
      img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80",
      rot: "-6deg",
    },
    {
      id: 2,
      title: "Neoclassic Form",
      desc: "A lighting study of modern geometric sculptures, studying high contrast, shadow depth, and concrete mineral textures under studio lighting.",
      img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
      rot: "4deg",
    },
    {
      id: 3,
      title: "Retro Cyberpunk",
      desc: "An exploration of tactile computing nodes, fluorescent orange backlighting, and industrial design models of vintage terminal hardware.",
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
      rot: "-3deg",
    },
    {
      id: 4,
      title: "Alpine Shadows",
      desc: "High-altitude environmental study, capturing dawn mists in the Swiss Alps, showcasing sharp ridges contrasting against soft clouds.",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      rot: "8deg",
    },
    {
      id: 5,
      title: "Cybernetic Path",
      desc: "Macro-photography tracing copper bus-bars and light paths on high-performance compute architectures, exploring structural tech density.",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      rot: "-4deg",
    },
    {
      id: 6,
      title: "Organic Drapes",
      desc: "Physics-based fabric simulations, capturing natural drapes, gravity dynamics, and linen micro-patterns under ambient light rays.",
      img: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=80",
      rot: "6deg",
    },
  ];

  // Split into 2 columns
  const col1Items = [items[0], items[2], items[4]];
  const col2Items = [items[1], items[3], items[5]];

  useEffect(() => {
    // GSAP ScrollTrigger context for cleaner cleanup
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !contentRef.current) return;

      // Pin the center content while the section scrolls
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      // Left column parallax (moves upward on scroll)
      if (col1Ref.current) {
        gsap.fromTo(
          col1Ref.current,
          { y: "50px" },
          {
            y: "-150px",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }

      // Right column parallax (moves upward at a faster speed)
      if (col2Ref.current) {
        gsap.fromTo(
          col2Ref.current,
          { y: "200px" },
          {
            y: "-320px",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="resume" // Map explorations to Resume / secondary page link anchor if clicked
      ref={sectionRef}
      className="relative w-full min-h-[220vh] md:min-h-[300vh] bg-bg flex flex-col overflow-hidden select-none"
    >
      {/* LAYER 1: PINNED CONTENT - STAYS CENTERED */}
      <div
        ref={contentRef}
        className="h-screen w-full flex flex-col items-center justify-center text-center px-6 z-10 pointer-events-none"
      >
        <div className="max-w-xl pointer-events-auto">
          {/* Eyebrow */}
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4 font-body font-medium">
            Explorations
          </p>
          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-body text-text-primary tracking-tight mb-4">
            Visual <span className="font-display italic">playground</span>
          </h2>
          {/* Subtext */}
          <p className="text-sm md:text-base text-muted max-w-sm mx-auto leading-relaxed mb-8">
            A self-directed stream of concepts, physical prototypes, and high-fidelity CGI art studies.
          </p>
          {/* Dribbble CTA */}
          <motion.a
            href="https://dribbble.com"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 relative group rounded-full text-xs font-medium bg-surface text-text-primary px-5 py-3 border border-white/10 cursor-pointer"
          >
            <span className="absolute -inset-[1px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="absolute inset-0 rounded-full bg-surface -z-20" />
            <span className="relative z-10 flex items-center gap-1.5">
              Explore Dribbble <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </motion.a>
        </div>
      </div>

      {/* LAYER 2: PARALLAX COLUMNS - SCROLLS PAST THE PINNED VIEW */}
      <div className="absolute inset-x-0 top-0 w-full flex justify-center py-20 z-20 pointer-events-none">
        <div className="grid grid-cols-2 gap-8 md:gap-40 max-w-[1200px] w-full px-6 md:px-12">
          
          {/* Column 1 */}
          <div ref={col1Ref} className="flex flex-col gap-12 md:gap-24 items-end justify-start pt-12">
            {col1Items.map((item) => (
              <motion.div
                key={item.id}
                style={{ rotate: item.rot }}
                whileHover={{ scale: 1.05, rotate: "0deg" }}
                onClick={() => setActiveItem(item)}
                className="w-full max-w-[280px] md:max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-stroke bg-surface/50 cursor-pointer pointer-events-auto shadow-2xl relative group transition-all duration-300 hover:border-white/25"
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Halftone Overlay */}
                <div
                  className="absolute inset-0 opacity-15 mix-blend-multiply pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                    backgroundSize: "5px 5px",
                  }}
                />

                {/* Bottom Title Bar overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="text-xs sm:text-sm font-body font-medium text-text-primary tracking-tight">
                    {item.title}
                  </h4>
                  <span className="text-[9px] text-muted uppercase tracking-wider font-mono">View Details</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Column 2 */}
          <div ref={col2Ref} className="flex flex-col gap-12 md:gap-24 items-start justify-start pt-48">
            {col2Items.map((item) => (
              <motion.div
                key={item.id}
                style={{ rotate: item.rot }}
                whileHover={{ scale: 1.05, rotate: "0deg" }}
                onClick={() => setActiveItem(item)}
                className="w-full max-w-[280px] md:max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-stroke bg-surface/50 cursor-pointer pointer-events-auto shadow-2xl relative group transition-all duration-300 hover:border-white/25"
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Halftone Overlay */}
                <div
                  className="absolute inset-0 opacity-15 mix-blend-multiply pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                    backgroundSize: "5px 5px",
                  }}
                />

                {/* Bottom Title Bar overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="text-xs sm:text-sm font-body font-medium text-text-primary tracking-tight">
                    {item.title}
                  </h4>
                  <span className="text-[9px] text-muted uppercase tracking-wider font-mono">View Details</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* LAYER 3: LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="absolute inset-0 bg-bg/95 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative bg-surface border border-stroke rounded-3xl p-4 sm:p-6 md:p-8 max-w-3xl w-full flex flex-col md:flex-row gap-6 sm:gap-8 z-10"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full border border-stroke bg-bg/50 text-muted hover:text-text-primary transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Image Column */}
              <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden border border-stroke bg-bg flex items-center justify-center relative shadow-inner">
                <img
                  src={activeItem.img}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 opacity-15 mix-blend-multiply pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                    backgroundSize: "4px 4px",
                  }}
                />
              </div>

              {/* Metadata Details Column */}
              <div className="w-full md:w-1/2 flex flex-col justify-between py-2">
                <div>
                  <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono mb-2 block">
                    Visual Playground STUDY
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-body font-normal text-text-primary tracking-tight mb-4">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed font-body">
                    {activeItem.desc}
                  </p>
                </div>

                <div className="border-t border-stroke pt-4 mt-6 sm:mt-12">
                  <div className="flex items-center justify-between text-[11px] text-muted font-mono mb-2">
                    <span>Dimension:</span>
                    <span className="text-text-primary">3840 x 3840 (4K)</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted font-mono">
                    <span>Render Pipeline:</span>
                    <span className="text-text-primary">GPU Redshift / ACES</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
