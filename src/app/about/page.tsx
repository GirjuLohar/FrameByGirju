"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Target,
  Eye,
  CheckCircle,
  Cpu,
  Handshake,
  Shield,
  ArrowRight,
  Rocket,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const coreIdentity = [
  {
    title: "Our Mission",
    description: "To democratize high-end AI capabilities for ambitious enterprises, transforming complex data into seamless human-centric digital experiences.",
    icon: Target,
    colorClass: "bg-primary-container/10 text-primary",
  },
  {
    title: "Our Vision",
    description: "To become the global standard for ethical AI development, where technology serves as an amplifier for human creativity and potential.",
    icon: Eye,
    colorClass: "bg-secondary-container/10 text-secondary",
  },
  {
    title: "Our Values",
    description: "Clinical precision, radical transparency, and a relentless pursuit of 'impossible' solutions guide every line of code we write.",
    icon: CheckCircle,
    colorClass: "bg-tertiary-container/10 text-tertiary",
  },
];

const philosophyItems = [
  {
    title: "Neural Engineering",
    description: "Our development process mimics biological neural growth—iterative, adaptive, and inherently scalable from day one.",
    icon: Cpu,
    colorClass: "primary-gradient text-white",
  },
  {
    title: "Long-Term Partnership",
    description: "We don't do 'one-offs.' We integrate into your business as a strategic technical arm, ensuring sustained growth through AI evolution.",
    icon: Handshake,
    colorClass: "bg-secondary-container text-white",
  },
  {
    title: "Ethical Alignment",
    description: "Security and ethics aren't features; they are the foundation. We build robust systems that respect privacy and compliance standards globally.",
    icon: Shield,
    colorClass: "bg-tertiary text-white",
  },
];

const stats = [
  { value: "150+", label: "AI AGENTS DEPLOYED" },
  { value: "98%", label: "CLIENT RETENTION" },
  { value: "12ms", label: "AVG LATENCY REDUCTION" },
  { value: "24/7", label: "STRATEGIC SUPPORT" },
];

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden py-16 md:py-24 bg-grid">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary-container/10 rounded-full">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span className="font-heading text-label-caps text-primary tracking-widest font-bold">
                  ABOUT OUR STUDIO
                </span>
              </div>
              <h1 className="font-heading text-display-xl lg:text-[72px] mb-6 leading-tight text-on-surface">
                Pioneering the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  AI-First Future
                </span>
              </h1>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
                We don't just build software; we architect intelligence. FRAMEBYGIRJU is a
                collective of visionary engineers and designers dedicated to pushing the
                boundaries of what's possible with AI.
              </p>
              <div className="flex flex-wrap gap-4 pt-4 w-full sm:w-auto justify-center lg:justify-start">
                <Link href="/#contact" className="w-full sm:w-auto">
                  <Button className="primary-gradient-btn w-full sm:w-auto px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 border-none cursor-pointer">
                    Partner With Us
                    <Rocket className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="#method" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto bg-surface-container text-on-surface px-8 py-4 rounded-xl font-bold border border-outline-variant hover:bg-surface-container-high transition-all cursor-pointer h-12"
                  >
                    Our Method
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex justify-center items-center w-full"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="w-full max-w-xl"
              >
                <img
                  className="w-full h-auto drop-shadow-2xl select-none"
                  alt="3D isometric cloud server architecture"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVrR051jq93rdkw5b6J9CcC1LfrIbFxlcQfh8r_2I3FyFj0sWwW_jTju1evlngAtDan5_5tGEWl2xdJxO4c66YyqdD73AbiPcdPHDaJvkmlaFgr0hT5-UAUPBSh8naCoPUagdF--b0-XujVDyPwMIBHd3fGYN9Q9nKNXIQCLXHhCQiADRndJZihOJAPg5kmrJiifgwOotFNA8GBKOrxRRCqKraq_GScTVxEmX6fQY-Mdy8K9q6ytSal8PWiDOYK0BTIoq2_6EqE3M"
                />
              </motion.div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-container/20 blur-3xl rounded-full -z-10"></div>
              <div className="absolute -bottom-20 -left-10 w-48 h-48 bg-primary-container/10 blur-3xl rounded-full -z-10"></div>
            </motion.div>
          </div>
          {/* Radial Grid Dot Background */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none -z-10"
            style={{
              backgroundImage: "radial-gradient(#0041c8 0.5px, transparent 0.5px)",
              backgroundSize: "24px 24px",
            }}
          ></div>
        </section>

        {/* Bento Identity Section */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16">
              <span className="font-heading text-label-caps text-primary mb-4 block font-bold">
                OUR CORE IDENTITY
              </span>
              <h2 className="font-heading text-headline-lg font-bold text-on-surface">
                The DNA of Innovation
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {coreIdentity.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group dark:bg-surface-container-lowest"
                  >
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${card.colorClass}`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-headline-md font-semibold mb-4 text-on-surface">
                      {card.title}
                    </h3>
                    <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-24 overflow-hidden" id="method">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              {/* Microchip Image on Left */}
              <motion.div
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="flex-1 relative w-full flex justify-center"
              >
                <div className="w-full max-w-md relative">
                  {/* Microchip Image Container */}
                  <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-xl border border-outline-variant/30 relative z-10">
                    <img
                      className="w-full h-full object-cover select-none"
                      alt="Futuristic microchip processor details"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-d0HM8YmH1OhURreOv7vbgRJ6za7y87aXNzzl267hjOXnI2OcNplT0xKrEWG-LEcwQrMZiGE9EK4IcZUvqvX_mx57r2V2Lb-mSJ3ZDcAkV1zAD2Es2E4GshPIu4clJIICNMfqT9hxsoQAVnpHs12ngRkqf2LbmpTaccxIGmLIX2risVwr5AHgWQepbEybw6xQvvilsVnhIqArCU2z0t0bBGKdrDZN8cVQIjTTorpnz7CCkYdoRWb_QKNNNAgNFYHPUeIqnASaFtQ"
                    />
                  </div>
                  {/* Floating Benchmarks Card outside the overflow wrapper */}
                  <div className="relative mt-4 md:mt-0 md:absolute md:-bottom-6 md:-right-6 p-6 bg-white/95 backdrop-blur-md rounded-xl border border-outline-variant shadow-xl max-w-[280px] z-20 dark:bg-surface-container-lowest/95">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <span className="font-heading font-bold text-sm text-on-surface">
                        Efficiency Benchmarks
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "94%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          className="h-full bg-primary"
                        ></motion.div>
                      </div>
                      <p className="text-xs text-on-surface-variant font-sans">
                        AI-Optimized Performance Score: <span className="font-bold">94%</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Text Description on Right */}
              <div className="flex-1 lg:pl-12 space-y-6 w-full">
                <span className="font-heading text-label-caps text-primary mb-4 block font-bold">
                  HOW WE WORK
                </span>
                <h2 className="font-heading text-headline-lg font-bold mb-8 text-on-surface leading-tight">
                  A Philosophy of <br /> Permanent Quality
                </h2>
                <div className="space-y-12">
                  {philosophyItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ x: 30, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex gap-6 items-start"
                      >
                        <div
                          className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${item.colorClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-heading text-[20px] font-bold mb-2 text-on-surface">
                            {item.title}
                          </h4>
                          <p className="text-on-surface-variant font-sans text-body-md leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <section className="bg-primary text-on-primary py-12">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="font-heading text-display-xl md:text-[54px] font-extrabold mb-2 text-white leading-tight">
                  {stat.value}
                </div>
                <div className="font-heading text-label-caps text-xs opacity-85 tracking-widest font-semibold">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Ready to Build CTA */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-surface-container rounded-[40px] py-20 px-8 border border-outline-variant/20 shadow-xl text-center max-w-4xl mx-auto overflow-hidden dark:bg-surface-container-lowest"
            >
              {/* Outer circles decorative */}
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-container/5 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10 text-center max-w-2xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-xs px-4 py-1 bg-secondary-fixed/50 border border-secondary-fixed rounded-full">
                  <span className="font-heading text-[10px] text-on-secondary-fixed font-bold tracking-widest uppercase">
                    Launch Your Vision
                  </span>
                </div>
                <h2 className="font-heading text-headline-lg font-bold text-on-surface">
                  Ready to Build the Future?
                </h2>
                <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed max-w-xl mx-auto">
                  Join the ranks of market leaders who have transformed their operations through
                  our custom AI digital solutions.
                </p>
                <div className="flex justify-center pt-6">
                  <Link href="/#contact">
                    <Button className="primary-gradient-btn px-8 py-4 rounded-xl font-bold flex items-center gap-2 border-none cursor-pointer h-12">
                      Get Started Today
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
