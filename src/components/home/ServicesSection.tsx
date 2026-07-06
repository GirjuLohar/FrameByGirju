"use client";

import { motion } from "framer-motion";
import { Bot, Cpu, Globe, Smartphone, Cloud, Code, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "AI Chatbots",
    description: "Intelligent chatbots that engage, support, and convert your customers 24/7 with human-like precision.",
    icon: Bot,
    colorClass: "bg-primary/5 text-primary group-hover:bg-primary/10",
    link: "/services#chatbots",
  },
  {
    title: "AI Automation",
    description: "Automate complex workflows and eliminate repetitive tasks to save significant time and operational costs.",
    icon: Cpu,
    colorClass: "bg-secondary/5 text-secondary group-hover:bg-secondary/10",
    link: "/services#automation",
  },
  {
    title: "Web Applications",
    description: "Custom web platforms built for high performance, infinite scalability, and rapid business growth.",
    icon: Globe,
    colorClass: "bg-primary-container/5 text-primary-container group-hover:bg-primary-container/10",
    link: "/services#web-apps",
  },
  {
    title: "Mobile Apps",
    description: "High-performance native and cross-platform mobile applications for iOS & Android that users truly love.",
    icon: Smartphone,
    colorClass: "bg-error/5 text-error group-hover:bg-error/10",
    link: "/services#mobile-apps",
  },
  {
    title: "SaaS Development",
    description: "Scalable, multi-tenant SaaS products designed to solve real market problems and scale your revenue.",
    icon: Cloud,
    colorClass: "bg-tertiary/5 text-tertiary group-hover:bg-tertiary/10",
    link: "/services#saas",
  },
  {
    title: "Custom Software",
    description: "Tailored software engineering solutions specifically designed to fit your unique and evolving business needs.",
    icon: Code,
    colorClass: "bg-primary/5 text-primary group-hover:bg-primary/10",
    link: "/services#custom-software",
  },
];

export function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section className="py-section bg-surface" id="services">
      <div className="max-w-container-max mx-auto px-6">
        {/* Title Block */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-label-caps font-heading text-primary tracking-[0.2em] font-bold block">
            WHAT WE DO
          </span>
          <h2 className="font-heading text-headline-lg font-bold text-on-surface">
            Digital Solutions That Drive Real Impact
          </h2>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white p-12 rounded-xl border border-outline-variant/30 isometric-lift group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Icon container */}
                  <div
                    className={`w-16 h-16 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300 ${service.colorClass}`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  {/* Heading */}
                  <h3 className="font-heading text-headline-md font-semibold mb-4 text-on-surface">
                    {service.title}
                  </h3>
                  {/* Paragraph */}
                  <p className="text-on-surface-variant text-body-md leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                {/* Action Link */}
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-1 text-primary font-bold text-body-md hover:gap-2 transition-all mt-auto group/link"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
