"use client";

import { motion } from "framer-motion";

export function StatsSection() {
  const stats = [
    { value: "100%", label: "Client Focused" },
    { value: "250+", label: "Solutions Built" },
    { value: "12ms", label: "Avg. Latency" },
    { value: "24/7", label: "Ongoing Support" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="bg-surface-container-low py-12 border-y border-outline-variant/30">
      <div className="max-w-container-max mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center space-y-1"
            >
              <span className="font-heading text-display-xl md:text-[54px] font-extrabold text-primary leading-tight">
                {stat.value}
              </span>
              <span className="text-label-caps font-heading text-on-surface-variant tracking-wider font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
