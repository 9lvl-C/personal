import { motion } from "framer-motion";
import { X, ArrowRight, Layers, Cpu, ShieldCheck } from "lucide-react";

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function DetailModal({ isOpen, onClose, title }: DetailModalProps) {
  if (!isOpen) return null;

  // Determine metadata based on clicked item
  const isJournal = title.includes("minimalism") || title.includes("interactions") || title.includes("WebGL") || title.includes("evolution") || title.includes("Thoughts") || title.includes("Journal");

  const metadata = isJournal
    ? {
        type: "Journal Entry Study",
        heading: title,
        sub: "A deep dive publication focusing on digital craft and technical artistry.",
        content: "This study explores how high-fidelity visual design, responsive layouts, and performance-tuned micro-interactions shape standard human-computer interactions. By combining robust layouts with fluid physical motions (like custom GSAP timelines, responsive parallax scrolling, and localized shaders), we build visual layers that guide human emotion and focus attention directly on core metrics without overcomplicating functional scope.",
        pillars: [
          { icon: Layers, label: "Core Layouts", desc: "Rigid grid structures tuned for typographic rhythm and density." },
          { icon: Cpu, label: "Calculated Motion", desc: "Non-linear timing functions representing physics-based springs." },
          { icon: ShieldCheck, label: "Accessibility First", desc: "Contrasting color parameters providing readable and high-contrast lines." },
        ],
        details: [
          { key: "Author", val: "Michael Smith" },
          { key: "Published", val: "July 2026" },
          { key: "Reading Time", val: "8 min read" },
        ],
      }
    : {
        type: "Featured Case Study",
        heading: title === "All Projects" ? "Visual Design & Development" : title,
        sub: "Designing seamless high-end products and high-performance frontends.",
        content: `This project showcases the complete end-to-end craft of ${title}. It combines strict visual boundaries, high-fidelity HLS video streams, and responsive layouts to establish a memorable design system. The system uses a limited, highly controlled color palette, spacious negative space margins, and physics-based GSAP or Framer Motion transitions that provide delightful touch feedback across both desktop and mobile platforms.`,
        pillars: [
          { icon: Layers, label: "WebGL Rendering", desc: "Hardware-accelerated shader layers offering responsive framerates." },
          { icon: Cpu, label: "Engineering Depth", desc: "Responsive TypeScript modules structured for speed and clean compilation." },
          { icon: ShieldCheck, label: "Premium Styling", desc: "Tailwind HSL custom variables providing pixel-perfect slate-slate themes." },
        ],
        details: [
          { key: "Role", val: "Lead Developer & Designer" },
          { key: "Client", val: "Awwwards / Redbull / Apple" },
          { key: "Platform", val: "Web / iOS / macOS" },
        ],
      };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-bg/95 backdrop-blur-md cursor-zoom-out"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="relative bg-surface border border-stroke rounded-3xl p-6 sm:p-8 max-w-2xl w-full h-[85vh] sm:h-auto max-h-[80vh] overflow-y-auto z-10 select-none custom-scrollbar"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full border border-stroke bg-bg/50 text-muted hover:text-text-primary transition-colors cursor-pointer"
          aria-label="Close case study modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-stroke pb-6 mb-6">
          <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono block mb-1">
            {metadata.type}
          </span>
          <h2 className="text-3xl font-body text-text-primary tracking-tight leading-tight">
            {metadata.heading}
          </h2>
          <p className="text-sm text-muted mt-2 font-body font-light">
            {metadata.sub}
          </p>
        </div>

        {/* Modal Description */}
        <div className="flex flex-col gap-6 text-xs sm:text-sm text-muted leading-relaxed font-body mb-8">
          <p>{metadata.content}</p>

          {/* Pillars of Design */}
          <div className="grid grid-cols-1 gap-4 mt-2">
            {metadata.pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <div key={idx} className="flex gap-3 p-3 bg-bg/50 border border-stroke rounded-xl items-start">
                  <IconComponent className="w-4 h-4 text-[#89AACC] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-text-primary font-semibold text-xs sm:text-sm">{pillar.label}</h4>
                    <p className="text-muted text-xs mt-0.5 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="border-t border-stroke pt-6">
          <div className="grid grid-cols-3 gap-4">
            {metadata.details.map((detail, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <span className="text-[10px] text-muted font-mono uppercase tracking-wider">{detail.key}</span>
                <span className="text-xs sm:text-sm text-text-primary font-body font-medium">{detail.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="px-5 py-2.5 rounded-full accent-gradient text-white text-xs font-semibold tracking-wide flex items-center gap-1.5 cursor-pointer shadow-md shadow-black/10"
          >
            Acknowledge <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>

      </motion.div>
    </div>
  );
}
