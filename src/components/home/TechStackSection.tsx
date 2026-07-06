"use client";

import { motion } from "framer-motion";

const techStack = [
  { name: "React" },
  { name: "Next.js" },
  { name: "OpenAI" },
  { name: "AWS" },
  { name: "Python" },
  { name: "TypeScript" },
];

export function TechStackSection() {
  return (
    <section className="py-12 bg-surface-container-low border-b border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-6">
        <div className="text-center mb-4">
          <span className="text-label-caps font-heading text-on-surface-variant opacity-70 tracking-widest font-semibold text-xs">
            TRUSTED TECH STACK
          </span>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-60 hover:opacity-100 transition-opacity duration-300">
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              whileHover={{ scale: 1.05, y: -2 }}
              className="font-heading font-bold text-headline-md text-on-surface cursor-default select-none"
            >
              <span>{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
