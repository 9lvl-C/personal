import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";

interface JournalProps {
  onEntryClick: (title: string) => void;
}

export default function Journal({ onEntryClick }: JournalProps) {
  const entries = [
    {
      id: 1,
      title: "The beauty of minimalism in modern design",
      category: "Philosophy",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=120&h=120&q=80",
      readTime: "4 min read",
      date: "Jul 15, 2026",
    },
    {
      id: 2,
      title: "Why micro-interactions and motion design matter",
      category: "Motion Design",
      img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=120&h=120&q=80",
      readTime: "6 min read",
      date: "Jun 28, 2026",
    },
    {
      id: 3,
      title: "Structuring fluid and scalable WebGL coordinates",
      category: "Engineering",
      img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=120&h=120&q=80",
      readTime: "8 min read",
      date: "May 14, 2026",
    },
    {
      id: 4,
      title: "The historic evolution of CSS grid & flexbox systems",
      category: "Systems",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=120&h=120&q=80",
      readTime: "5 min read",
      date: "Apr 02, 2026",
    },
  ];

  return (
    <section id="journal" className="bg-bg py-20 md:py-32 select-none">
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
                Journal
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-body font-normal text-text-primary tracking-tight mb-4">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            {/* Subtext */}
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md font-body">
              Sharing thoughts on human-computer interaction, design engineering, and modern creative workflows.
            </p>
          </div>

          {/* Desktop-only action button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEntryClick("All Thoughts")}
            className="hidden md:inline-flex items-center gap-2 relative group rounded-full text-xs font-medium bg-surface text-text-primary px-5 py-3 border border-white/10 cursor-pointer"
          >
            {/* Accent gradient ring on hover */}
            <span className="absolute -inset-[1px] rounded-full bg-gradient-to-r from-[#89AACC] to-[#4E85BF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="absolute inset-0 rounded-full bg-surface -z-20" />
            <span className="relative z-10 flex items-center gap-2">
              View all thoughts <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </motion.button>
        </motion.div>

        {/* Journal Entries List - Horizontal pills */}
        <div className="flex flex-col gap-5 max-w-4xl mx-auto">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              onClick={() => onEntryClick(entry.title)}
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 p-4 md:p-5 bg-surface/30 hover:bg-surface border border-stroke rounded-[24px] sm:rounded-full transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -3, borderColor: "rgba(137, 170, 204, 0.3)" }}
            >
              {/* Left Side: Thumbnail & Title Info */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto text-center sm:text-left">
                {/* Image */}
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-stroke relative">
                  <img
                    src={entry.img}
                    alt={entry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
                </div>

                {/* Title & Category */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted/80 font-mono">
                    {entry.category}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-body font-medium text-text-primary group-hover:text-white transition-colors duration-200">
                    {entry.title}
                  </h3>
                </div>
              </div>

              {/* Right Side: Read time, date, action indicator */}
              <div className="flex items-center gap-4 sm:gap-6 mt-2 sm:mt-0">
                <div className="flex items-center gap-3 text-right">
                  <span className="text-[10px] sm:text-xs text-muted font-mono">{entry.date}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-stroke" />
                  <span className="text-[10px] sm:text-xs text-muted font-mono">{entry.readTime}</span>
                </div>

                {/* Arrow */}
                <div className="w-8 h-8 rounded-full border border-stroke bg-surface/50 group-hover:bg-text-primary group-hover:text-bg transition-all duration-300 flex items-center justify-center text-muted group-hover:scale-105 shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="flex justify-center mt-10 sm:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onEntryClick("All Thoughts")}
            className="w-full py-4 rounded-xl bg-surface border border-stroke text-text-primary text-xs font-semibold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            View all thoughts <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}
