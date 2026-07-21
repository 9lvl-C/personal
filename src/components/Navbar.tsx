import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 select-none">
      <div className="inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-all duration-500 shadow-lg shadow-black/40">
        <div className="flex items-center gap-1 md:gap-2">
          {/* 1. Logo */}
          <motion.div
            onHoverStart={() => setIsLogoHovered(true)}
            onHoverEnd={() => setIsLogoHovered(false)}
            whileHover={{ scale: 1.1 }}
            className="relative w-9 h-9 rounded-full p-[1px] flex items-center justify-center cursor-pointer transition-transform duration-300"
            id="nav-logo"
          >
            <div
              className={`absolute inset-0 rounded-full transition-all duration-500 ${
                isLogoHovered
                  ? "bg-gradient-to-l from-[#89AACC] to-[#4E85BF]"
                  : "bg-gradient-to-r from-[#89AACC] to-[#4E85BF]"
              }`}
            />
            <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="font-display italic text-text-primary text-[13px] font-semibold">MA</span>
            </div>
          </motion.div>

          {/* 2. Divider */}
          <div className="w-px h-5 bg-stroke mx-1" />

          {/* 3. Title */}
          <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-[#1F1F1F] text-white select-none font-body">
            MOHAMMED ALMARZOOQ
          </span>

          {/* 4. Divider */}
          <div className="w-px h-5 bg-stroke mx-1" />

          {/* 5. "Say hi" button */}
          <div className="relative group flex items-center justify-center" id="nav-action-say-hi">
            {/* Ambient border behind on hover */}
            <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-[2px]" />
            <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <a
              href="https://x.com/848686"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 rounded-full bg-surface border border-white/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-text-primary backdrop-blur-md flex items-center gap-1 transition-all duration-300 group-hover:border-transparent group-hover:text-white"
            >
              Say hi <span className="font-sans">↗</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
