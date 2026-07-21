import { motion } from "framer-motion";
import { X, Briefcase, GraduationCap, Code, Award } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const experiences = [
    {
      role: "Lead Creative Developer & Art Director",
      company: "Stripe",
      period: "2023 - Present • Chicago, IL",
      bullets: [
        "Architecting interactive spatial payment dashboards, leading to a 34% increase in user session retention.",
        "Directing motion frameworks and brand systems utilized across the entire product suite.",
        "Developing customized WebGL graphics pipelines for hardware-accelerated charting layers.",
      ],
    },
    {
      role: "Senior Creative Technologist",
      company: "Active Theory",
      period: "2020 - 2023 • Los Angeles, CA",
      bullets: [
        "Crafted immersive virtual reality events and complex WebGL experiences for Spotify, Google, and Coachella.",
        "Refined custom shaders and custom physical simulations, reducing overall memory overhead by 40%.",
        "Pioneered GSAP scroll-driven storytelling techniques for award-winning high-fidelity landing pages.",
      ],
    },
    {
      role: "Interactive Designer & Developer",
      company: "Vucko",
      period: "2018 - 2020 • Toronto, ON",
      bullets: [
        "Designed and implemented high-contrast corporate identity micro-sites with complex micro-animations.",
        "Maintained standard internal design tokens, connecting Figma workflows to React component styles.",
      ],
    },
  ];

  const educations = [
    {
      degree: "Master of Fine Arts in Design Systems",
      school: "Rhode Island School of Design (RISD)",
      period: "2016 - 2018",
    },
    {
      degree: "B.S. in Computer Science & Human-Computer Interaction",
      school: "Northwestern University",
      period: "2012 - 2016",
    },
  ];

  const skillCategories = [
    {
      title: "Motion & Graphics",
      skills: ["WebGL", "Three.js", "GSAP", "Framer Motion", "Shaders (GLSL)", "Figma"],
    },
    {
      title: "Core Engineering",
      skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Vite", "HLS.js", "Express"],
    },
    {
      title: "Art & Direction",
      skills: ["CGI Simulation", "Typography Pairing", "Interactive Layouts", "Brand Systems"],
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop overlay */}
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
        className="relative bg-surface border border-stroke rounded-3xl p-6 sm:p-8 max-w-4xl w-full h-[90vh] sm:h-auto max-h-[85vh] overflow-y-auto z-10 select-none custom-scrollbar"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full border border-stroke bg-bg/50 text-muted hover:text-text-primary transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="border-b border-stroke pb-6 mb-6">
          <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-mono block mb-1">
            CURRICULUM VITAE
          </span>
          <h2 className="text-3xl sm:text-4xl font-body text-text-primary tracking-tight">
            Michael Smith <span className="font-display italic text-2xl sm:text-3xl font-light text-muted">— Designer & Engineer</span>
          </h2>
          <p className="text-xs text-muted font-mono mt-2">
            Based in Chicago, IL • hello@michaelsmith.com • Available for Worldwide Commissions
          </p>
        </div>

        {/* Modal Body: Two column grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column: Experience */}
          <div className="md:col-span-8 flex flex-col gap-6">
            <div className="flex items-center gap-2 text-text-primary font-medium border-b border-stroke pb-2">
              <Briefcase className="w-4 h-4 text-[#89AACC]" />
              <h3 className="font-body text-sm uppercase tracking-[0.15em]">Experience</h3>
            </div>

            <div className="flex flex-col gap-6">
              {experiences.map((exp, i) => (
                <div key={i} className="flex flex-col gap-1 text-xs sm:text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-semibold text-text-primary font-body">{exp.role}</h4>
                    <span className="text-[11px] text-[#89AACC] font-mono">{exp.company}</span>
                  </div>
                  <span className="text-[11px] text-muted font-mono mb-2 block">{exp.period}</span>
                  <ul className="list-disc pl-4 text-muted text-xs flex flex-col gap-1 leading-relaxed font-body">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Skills & Education */}
          <div className="md:col-span-4 flex flex-col gap-8">
            
            {/* Skills */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-text-primary font-medium border-b border-stroke pb-2">
                <Code className="w-4 h-4 text-[#4E85BF]" />
                <h3 className="font-body text-sm uppercase tracking-[0.15em]">Capabilities</h3>
              </div>

              <div className="flex flex-col gap-4">
                {skillCategories.map((cat, i) => (
                  <div key={i} className="flex flex-col gap-1.5">
                    <h4 className="text-[11px] font-mono text-muted uppercase tracking-wider">{cat.title}</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 rounded bg-bg border border-stroke text-text-primary text-[10px] sm:text-xs font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-text-primary font-medium border-b border-stroke pb-2">
                <GraduationCap className="w-4 h-4 text-[#89AACC]" />
                <h3 className="font-body text-sm uppercase tracking-[0.15em]">Education</h3>
              </div>

              <div className="flex flex-col gap-4">
                {educations.map((edu, i) => (
                  <div key={i} className="text-xs">
                    <h4 className="font-semibold text-text-primary font-body">{edu.degree}</h4>
                    <span className="text-muted block font-body mt-0.5">{edu.school}</span>
                    <span className="text-[10px] text-muted font-mono block mt-0.5">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards & Press */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-text-primary font-medium border-b border-stroke pb-2">
                <Award className="w-4 h-4 text-[#4E85BF]" />
                <h3 className="font-body text-sm uppercase tracking-[0.15em]">Press</h3>
              </div>
              <div className="text-[11px] text-muted leading-relaxed font-body flex flex-col gap-1">
                <p>• Awwwards Site of the Year Nominee '25</p>
                <p>• FWA of the Month x3 (2022 - 2024)</p>
                <p>• CSSDA Best UI/UX Designer Winner</p>
              </div>
            </div>

          </div>

        </div>
      </motion.div>
    </div>
  );
}
