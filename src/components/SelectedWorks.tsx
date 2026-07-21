import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface SelectedWorksProps {
  onWorkClick: (title: string) => void;
}

export default function SelectedWorks({ onWorkClick }: SelectedWorksProps) {
  const projects = [
    {
      id: 1,
      title: "Automotive Motion",
      category: "CGI & Motion",
      img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
      cols: "md:col-span-7",
      aspect: "aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:h-[480px]",
    },
    {
      id: 2,
      title: "Urban Architecture",
      category: "Spatial Design",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      cols: "md:col-span-5",
      aspect: "aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:h-[480px]",
    },
    {
      id: 3,
      title: "Human Perspective",
      category: "Art Direction",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
      cols: "md:col-span-5",
      aspect: "aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:h-[480px]",
    },
    {
      id: 4,
      title: "Brand Identity",
      category: "Identity & Typography",
      img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
      cols: "md:col-span-7",
      aspect: "aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:h-[480px]",
    },
  ];

  return (
    <section id="work" className="bg-bg py-20 md:py-32 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header pattern using whileInView */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-body font-medium">
                Selected Work
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-body font-normal text-text-primary tracking-tight mb-4">
              Featured <span className="font-display italic">projects</span>
            </h2>
            {/* Subtext */}
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md font-body">
              A selection of projects I've worked on, from concept to launch. Custom-crafted, high-fidelity engineering.
            </p>
          </div>

          {/* Desktop-only action button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onWorkClick("All Projects")}
            className="hidden md:inline-flex items-center gap-2 relative group rounded-full text-xs font-medium bg-surface text-text-primary px-5 py-3 border border-white/10 cursor-pointer"
          >
            {/* Accent gradient ring on hover */}
            <span className="absolute -inset-[1px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="absolute inset-0 rounded-full bg-surface -z-20" />
            <span className="relative z-10 flex items-center gap-2">
              View all work <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </motion.button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={`${project.cols} ${project.aspect} relative group rounded-3xl overflow-hidden border border-stroke bg-surface cursor-pointer`}
              onClick={() => onWorkClick(project.title)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: project.id * 0.05 }}
            >
              {/* Background image zoom */}
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 -z-20 absolute inset-0"
              />

              {/* Halftone dot matrix overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none -z-10"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1.2px, transparent 1.2px)",
                  backgroundSize: "6px 6px",
                }}
              />

              {/* Default Ambient Bottom Card Gradient (highly readable captions) */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex items-end justify-between group-hover:opacity-0 transition-opacity duration-400 z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted/80 font-mono mb-1 block">
                    {project.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-body font-medium text-text-primary tracking-tight">
                    {project.title}
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/20 bg-black/40 flex items-center justify-center text-text-primary">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Hover Full Card Overlay: bg-bg/70 with backdrop-blur-lg */}
              <div className="absolute inset-0 bg-bg/75 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-500 flex flex-col items-center justify-center p-6 text-center z-20">
                <span className="text-xs uppercase tracking-[0.2em] text-muted mb-2 font-mono">
                  {project.category}
                </span>

                {/* Animated gradient ring pill hover */}
                <div className="relative p-[1.5px] rounded-full overflow-hidden shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#89AACC] to-[#4E85BF] animate-gradient-shift animate-gradient-shift" />
                  <div className="relative px-6 py-2.5 bg-white rounded-full text-black font-body text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-2">
                    View — <span className="font-display italic text-sm sm:text-base font-normal">{project.title}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All Work Button */}
        <div className="flex justify-center mt-10 md:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onWorkClick("All Projects")}
            className="w-full py-4 rounded-xl bg-surface border border-stroke text-text-primary text-xs font-semibold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            View all work <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}
