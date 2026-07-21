import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Twitter, Linkedin, Github, Dribbble, ArrowUpRight } from "lucide-react";

interface FooterProps {
  onBackToTopClick: () => void;
}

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
    { name: "Twitter", href: "https://twitter.com", icon: Twitter },
    { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { name: "Dribbble", href: "https://dribbble.com", icon: Dribbble },
    { name: "GitHub", href: "https://github.com", icon: Github },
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
              .fill("BUILDING THE FUTURE •")
              .map((text, i) => (
                <span key={i} className="hover:text-text-primary/40 transition-colors duration-300">{text}</span>
              ))}
          </div>
          {/* Column 2 (duplicate for seamless loop) */}
          <div className="flex gap-8 px-4 shrink-0">
            {Array(10)
              .fill("BUILDING THE FUTURE •")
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
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block font-body font-medium">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-body text-text-primary tracking-tight mb-8">
            Let's build something <span className="font-display italic">extraordinary</span>
          </h2>

          {/* Social button with gradient hover border ring */}
          <motion.a
            href="https://x.com/848686"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 rounded-full text-base sm:text-lg md:text-xl font-display italic text-text-primary bg-surface px-8 py-5 border border-white/10 cursor-pointer shadow-xl transition-all duration-300"
          >
            {/* Gradient ring */}
            <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-[1px]" />
            <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="absolute inset-0 rounded-full bg-surface -z-20" />

            <span className="relative z-10 flex items-center gap-2 text-text-primary font-medium tracking-tight font-sans not-italic text-sm sm:text-base">
              Connect on X (@848686)
              <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </span>
          </motion.a>
        </motion.div>
      </div>

      {/* 3. Footer Bar */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 border-t border-stroke pt-12 relative z-10 flex flex-col sm:flex-row gap-6 items-center justify-between">
        
        {/* Availability Status */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]"></span>
          </div>
          <span className="text-xs text-muted font-body font-medium">Available for new projects</span>
        </div>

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
          <span>© 2026 Mohammed Almarzooq. All rights reserved.</span>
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
