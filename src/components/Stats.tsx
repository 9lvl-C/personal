import { motion } from "framer-motion";

export default function Stats() {
  const statsList = [
    {
      id: 1,
      metric: "4.9+",
      label: "KSU GPA",
      detail: "Maintaining outstanding academic performance at King Saud University, specializing in advanced Computer Science and Security.",
    },
    {
      id: 2,
      metric: "50+",
      label: "Security Labs",
      detail: "Completed hands-on practical virtual rooms on network defense, penetration testing, and cryptography.",
    },
    {
      id: 3,
      metric: "12+",
      label: "Open Source Tools",
      detail: "Developing public security scanners, custom scripts, and software utilities published live on GitHub.",
    },
  ];

  return (
    <section className="bg-bg py-24 md:py-36 border-t border-b border-stroke select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Metric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {statsList.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="flex flex-col gap-4 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}
            >
              {/* Massive Metric */}
              <div className="text-6xl md:text-7xl lg:text-8xl font-display font-medium text-text-primary tracking-tighter leading-none group-hover:text-accent-gradient transition-all duration-500">
                <span className="bg-gradient-to-r from-text-primary to-text-primary group-hover:from-[#89AACC] group-hover:to-[#4E85BF] bg-clip-text group-hover:text-transparent transition-all duration-500">
                  {stat.metric}
                </span>
              </div>

              {/* Title & Divider */}
              <div className="flex flex-col gap-2">
                <div className="h-[2px] w-12 bg-gradient-to-r from-[#89AACC] to-[#4E85BF] group-hover:w-full transition-all duration-500" />
                <h3 className="text-sm uppercase tracking-[0.2em] text-text-primary font-body font-semibold">
                  {stat.label}
                </h3>
              </div>

              {/* Detail paragraph */}
              <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-xs font-body">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
