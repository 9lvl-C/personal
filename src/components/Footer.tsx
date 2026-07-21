import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Twitter, Linkedin, Github, ArrowUpRight } from "lucide-react";

interface FooterProps {
  onBackToTopClick: () => void;
}

const SnapchatIcon = () => (
  <svg viewBox="0 0 512 512" fill="currentColor" className="w-4 h-4">
    <path d="M444.17 240.57c-17.59-11.23-34.58-25.04-46.75-43.14-11.16-16.59-15.53-37-14.73-56.76.54-13.3 2.1-26.68 1.41-39.95-3.32-63.53-48.43-112.51-111-120.36-22.61-2.83-45.54-2.84-68.15 0-62.59 7.85-107.71 56.83-111 120.36-.69 13.27.87 26.65 1.41 39.95.8 19.74-3.57 40.17-14.73 56.76-12.17 18.1-29.16 31.91-46.75 43.14-8.77 5.59-14.37 14.88-15.11 25.13-.88 12.16 5 24 15.11 30.43 14 8.86 28.53 16.89 44 23.36 7.42 3.1 12 10.39 12 18.38v.13c-.15 2.53-.16 5.09-.12 7.64.21 11.28-7.85 21.2-19 22.8-13 1.86-26.17 1-38.31-4.7-9.5-4.47-15.54-14.07-15.53-24.54 0-11.39-10.15-20.2-21.43-18.84-11.66 1.4-19 12.39-16.71 23.8 4 20.31 16 37.6 33.72 47.92 11.83 6.89 25 11 38.28 12.11 13.58 1.15 25.41-7.81 27.53-21.36.94-6 .71-12.24.46-18.33a4 4 0 0 1 4-4.17c24.16.52 46.54 9.17 65.57 24.89 8.27 6.84 18.57 10.61 29.21 10.61s20.94-3.77 29.21-10.61c19-15.72 41.41-24.37 65.57-24.89a4 4 0 0 1 4 4.17c-.25 6.09-.48 12.33.46 18.33 2.12 13.55 13.95 22.51 27.53 21.36 13.28-1.11 26.45-5.22 38.28-12.11 17.72-10.32 29.72-27.61 33.72-47.92 2.29-11.41-5.05-22.4-16.71-23.8-11.28-1.36-21.43 7.45-21.43 18.84 0 10.47-6 20.07-15.53 24.54-12.14 5.7-25.31 6.56-38.31 4.7-11.15-1.6-19.21-11.52-19-22.8.04-2.55.03-5.11-.12-7.64v-.13c0-8 4.58-15.28 12-18.38 15.47-6.47 30-14.5 44-23.36 10.11-6.43 16-18.27 15.11-30.43-.74-10.25-6.34-19.54-15.11-25.13z" />
  </svg>
);

export default function Footer({ onBackToTopClick }: FooterProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  // 1. GSAP Infinite Marquee Scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".marquee-inner", {
        xPercent: -50,
        ease: "none",
        duration: 30, // loops infinitely over 30s
        repeat: -1,
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  const socials = [
    { name: "Twitter", href: "https://x.com/848686", icon: Twitter },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/malmarzooq", icon: Linkedin },
    { name: "Snapchat", href: "https://snapchat.com/add/eccyi", icon: SnapchatIcon },
    { name: "GitHub", href: "https://github.com/9lvl-C", icon: Github },
  ];

  return (
    <footer className="relative w-full bg-bg pt-24 pb-12 overflow-hidden select-none" id="footer">
      
      {/* Premium Cyber-Security Grid & Ambient Glowing Nodes (Highly Performant) */}
      <div className="absolute inset-0 overflow-hidden -z-20 bg-[#060606] select-none pointer-events-none">
        {/* Glowing Ambient Core */}
        <div className="absolute bottom-1/4 right-1/3 w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full bg-[radial-gradient(circle,rgba(78,133,191,0.12)_0%,transparent_70%)] animate-pulse-slow gpu-accelerated" />
        <div className="absolute top-1/4 left-1/4 w-[45vw] h-[45vw] max-w-[450px] max-h-[450px] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.06)_0%,transparent_70%)] animate-float-slow gpu-accelerated" />
        
        {/* Tech Cyber Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px"
          }}
        />

        {/* Tech Dot Matrix Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: "22px 22px"
          }}
        />

        {/* Diagonal Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(78,133,191,0.02),rgba(0,0,0,0),rgba(239,68,68,0.02))] bg-[length:100%_4px,3px_100%] opacity-20" />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-radial-vignette" />
        {/* Top Fade overlay */}
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-bg to-transparent" />
      </div>

      {/* 1. GSAP Marquee */}
      <div ref={marqueeRef} className="w-full overflow-hidden border-t border-b border-stroke py-4 select-none relative bg-surface/20 backdrop-blur-xs mb-20">
        <div className="marquee-inner flex whitespace-nowrap text-3xl sm:text-5xl md:text-6xl font-display italic text-text-primary/10 tracking-widest uppercase">
          {/* Column 1 */}
          <div className="flex gap-8 px-4 shrink-0">
            {Array(10)
              .fill("TURNING IDEAS INTO REALITY •")
              .map((text, i) => (
                <span key={i} className="hover:text-text-primary/40 transition-colors duration-300">{text}</span>
              ))}
          </div>
          {/* Column 2 (duplicate for seamless loop) */}
          <div className="flex gap-8 px-4 shrink-0">
            {Array(10)
              .fill("TURNING IDEAS INTO REALITY •")
              .map((text, i) => (
                <span key={`dup-${i}`} className="hover:text-text-primary/40 transition-colors duration-300">{text}</span>
              ))}
          </div>
        </div>
      </div>

      {/* 2. Primary CTA / Contact Area */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col items-center text-center mb-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-xl flex flex-col items-center"
        >
          {/* Email button with gradient hover border ring */}
          <motion.a
            href="mailto:malmarzooq@outlook.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 rounded-full text-base sm:text-lg md:text-xl font-display italic text-text-primary bg-surface px-8 py-5 border border-white/10 cursor-pointer shadow-xl transition-all duration-300"
          >
            {/* Gradient ring */}
            <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-[1px]" />
            <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="absolute inset-0 rounded-full bg-surface -z-20" />

            <span className="relative z-10 flex items-center gap-2 text-text-primary font-medium tracking-tight font-sans not-italic text-sm sm:text-base">
              malmarzooq@outlook.com
              <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </span>
          </motion.a>
        </motion.div>
      </div>

      {/* 3. Footer Bar */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 border-t border-stroke pt-12 relative z-10 flex flex-col sm:flex-row gap-6 items-center justify-between">
        
        {/* Social Links */}
        <div className="flex items-center gap-4">
          {socials.map((social) => {
            const IconComponent = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-9 h-9 rounded-full border border-stroke bg-surface/40 hover:bg-surface flex items-center justify-center text-muted hover:text-text-primary transition-all duration-300"
                aria-label={social.name}
              >
                <IconComponent className="w-4 h-4" />
              </motion.a>
            );
          })}
        </div>

        {/* Copyright or Back to Top */}
        <div className="flex flex-col items-center sm:items-end gap-1 font-mono text-[10px] text-muted">
          <span>© 2026 Mohammed Almarzooq</span>
          <button
            onClick={onBackToTopClick}
            className="hover:text-text-primary transition-colors cursor-pointer mt-1 flex items-center gap-1 font-sans font-semibold tracking-wider uppercase text-[9px]"
          >
            Back to top ↑
          </button>
        </div>

      </div>
    </footer>
  );
}
