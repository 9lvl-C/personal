import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Github, Linkedin, Twitter, ArrowUpRight, ShieldCheck, Cpu, Code } from "lucide-react";

interface HeroProps {
  onSeeWorksClick?: () => void;
}

// Custom Snapchat Ghost SVG with precise paths
const SnapchatIcon = () => (
  <svg viewBox="0 0 512 512" fill="currentColor" className="w-5 h-5">
    <path d="M444.17 240.57c-17.59-11.23-34.58-25.04-46.75-43.14-11.16-16.59-15.53-37-14.73-56.76.54-13.3 2.1-26.68 1.41-39.95-3.32-63.53-48.43-112.51-111-120.36-22.61-2.83-45.54-2.84-68.15 0-62.59 7.85-107.71 56.83-111 120.36-.69 13.27.87 26.65 1.41 39.95.8 19.74-3.57 40.17-14.73 56.76-12.17 18.1-29.16 31.91-46.75 43.14-8.77 5.59-14.37 14.88-15.11 25.13-.88 12.16 5 24 15.11 30.43 14 8.86 28.53 16.89 44 23.36 7.42 3.1 12 10.39 12 18.38v.13c-.15 2.53-.16 5.09-.12 7.64.21 11.28-7.85 21.2-19 22.8-13 1.86-26.17 1-38.31-4.7-9.5-4.47-15.54-14.07-15.53-24.54 0-11.39-10.15-20.2-21.43-18.84-11.66 1.4-19 12.39-16.71 23.8 4 20.31 16 37.6 33.72 47.92 11.83 6.89 25 11 38.28 12.11 13.58 1.15 25.41-7.81 27.53-21.36.94-6 .71-12.24.46-18.33a4 4 0 0 1 4-4.17c24.16.52 46.54 9.17 65.57 24.89 8.27 6.84 18.57 10.61 29.21 10.61s20.94-3.77 29.21-10.61c19-15.72 41.41-24.37 65.57-24.89a4 4 0 0 1 4 4.17c-.25 6.09-.48 12.33.46 18.33 2.12 13.55 13.95 22.51 27.53 21.36 13.28-1.11 26.45-5.22 38.28-12.11 17.72-10.32 29.72-27.61 33.72-47.92 2.29-11.41-5.05-22.4-16.71-23.8-11.28-1.36-21.43 7.45-21.43 18.84 0 10.47-6 20.07-15.53 24.54-12.14 5.7-25.31 6.56-38.31 4.7-11.15-1.6-19.21-11.52-19-22.8.04-2.55.03-5.11-.12-7.64v-.13c0-8 4.58-15.28 12-18.38 15.47-6.47 30-14.5 44-23.36 10.11-6.43 16-18.27 15.11-30.43-.74-10.25-6.34-19.54-15.11-25.13z" />
  </svg>
);

export default function Hero({ onSeeWorksClick }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  const roles = [
    "Computer Science Student",
    "Cybersecurity Enthusiast"
  ];
  const [roleIndex, setRoleIndex] = useState(0);

  // 1. Loop roles every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  // 2. GSAP Entrance Timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2 },
        0.1
      );

      tl.fromTo(
        ".blur-in",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15 },
        0.3
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Ordered: LinkedIn ➔ GitHub ➔ X ➔ Snapchat
  const socials = [
    {
      name: "LinkedIn",
      tag: "Professional Network",
      url: "https://www.linkedin.com/in/malmarzooq",
      icon: <Linkedin className="w-5 h-5" />,
      color: "hover:text-[#0A66C2]",
    },
    {
      name: "GitHub",
      tag: "@9lvl-C",
      url: "https://github.com/9lvl-C",
      icon: <Github className="w-5 h-5" />,
      color: "hover:text-[#F0F6FC]",
    },
    {
      name: "X (Twitter)",
      tag: "@848686",
      url: "https://x.com/848686",
      icon: <Twitter className="w-5 h-5" />,
      color: "hover:text-[#1DA1F2]",
    },
    {
      name: "Snapchat",
      tag: "Social Stories",
      url: "https://snapchat.com/t/rBkXxzvT",
      icon: <SnapchatIcon />,
      color: "hover:text-[#FFFC00]",
    },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col justify-between items-center text-center px-6 py-20 overflow-hidden select-none"
    >
      {/* Premium Cyber-Security Grid & Ambient Glowing Nodes (Highly Performant) */}
      <div className="absolute inset-0 overflow-hidden -z-20 bg-[#060606] select-none pointer-events-none">
        {/* Glowing Ambient Core 1 (Cyber Blue) */}
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full bg-[radial-gradient(circle,rgba(78,133,191,0.14)_0%,transparent_70%)] animate-pulse-slow gpu-accelerated" />
        
        {/* Glowing Ambient Core 2 (Security Red) */}
        <div className="absolute bottom-1/4 right-1/4 w-[45vw] h-[45vw] max-w-[450px] max-h-[450px] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.08)_0%,transparent_70%)] animate-float-slow gpu-accelerated" />
        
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
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-bg via-bg/90 to-transparent" />
      </div>

      {/* Spacer to push content down */}
      <div className="h-16" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center justify-center my-auto w-full">
        {/* Eyebrow */}
        <p className="blur-in text-xs sm:text-sm text-muted uppercase tracking-[0.3em] mb-6 font-body font-medium">
          MOHAMMED ALMARZOOQ
        </p>

        {/* Name */}
        <h1 className="name-reveal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.95] tracking-tight text-text-primary mb-6">
          Mohammed Almarzooq
        </h1>

        {/* Role line */}
        <div className="blur-in flex items-center justify-center gap-1.5 text-base sm:text-lg md:text-xl text-muted font-body mb-10">
          <span>A</span>
          <div className="h-7 min-w-[200px] sm:min-w-[250px] inline-flex items-center justify-center overflow-hidden relative">
            <span
              key={roleIndex}
              className="font-display italic text-text-primary animate-role-fade-in inline-block font-medium text-lg sm:text-2xl"
            >
              {roles[roleIndex]}
            </span>
          </div>
          <span>at King Saud University.</span>
        </div>

        {/* Redesigned Beautiful "Code. Protect. Evolve." description */}
        <div className="blur-in w-full max-w-xl mx-auto mb-14">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xl sm:text-2xl md:text-3xl font-medium tracking-wide">
            
            {/* Code word style */}
            <span className="flex items-center gap-1.5 font-mono text-[#89AACC] px-3 py-1 rounded bg-[#89AACC]/5 border border-[#89AACC]/15 shadow-[0_0_20px_rgba(137,170,204,0.1)]">
              <Code className="w-4 h-4 sm:w-5 sm:h-5 text-[#89AACC] stroke-[2.5]" />
              <span>Code.</span>
            </span>

            {/* Protect word style */}
            <span className="flex items-center gap-1.5 font-sans font-extrabold text-white px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-950/20 to-[#1F1F1F] border border-red-500/30 shadow-[0_0_25px_rgba(239,68,68,0.15)] relative overflow-hidden group">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 stroke-[2.5]" />
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-red-300">Protect.</span>
            </span>

            {/* Evolve word style */}
            <span className="flex items-center gap-1.5 font-display italic text-[#4E85BF] px-3 py-1 bg-gradient-to-r from-[#4E85BF]/10 to-transparent border-b-2 border-dashed border-[#4E85BF]/40">
              <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-[#4E85BF]" />
              <span className="font-semibold tracking-widest bg-gradient-to-r from-[#4E85BF] to-[#89AACC] bg-clip-text text-transparent">Evolve.</span>
            </span>

          </div>
        </div>

        {/* Bento-style social cards or capsule list */}
        <div className="blur-in w-full max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full text-left">
            {socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="relative bg-[#141414]/80 border border-[#1F1F1F] rounded-2xl p-5 flex flex-col justify-between group overflow-hidden cursor-pointer h-32 transition-colors duration-300 hover:border-white/20 hover:bg-[#1C1C1C]"
              >
                {/* The subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

                {/* Top Row: Icon and Link Indicator */}
                <div className="relative flex justify-between items-start z-10">
                  <div className={`text-muted transition-colors duration-300 ${social.color}`}>
                    {social.icon}
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/5 bg-black/20 flex items-center justify-center text-muted group-hover:text-text-primary group-hover:border-white/25 group-hover:bg-black/40 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Bottom Row: Text labels */}
                <div className="relative z-10 mt-auto">
                  <p className="text-[10px] uppercase tracking-widest text-[#878787] mb-0.5 font-mono">
                    {social.tag}
                  </p>
                  <p className="text-sm font-medium text-text-primary group-hover:text-white transition-colors duration-300">
                    {social.name}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Status indicator */}
      <div className="relative z-10 flex flex-col items-center gap-2 mt-12" id="hero-scroll-indicator">
        <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono">Status: Connected</span>
        <div className="w-px h-10 bg-stroke relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-[#89AACC] to-[#4E85BF] animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
