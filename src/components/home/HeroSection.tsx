"use client";

import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const, // easeOutExpo
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const floatTransition = {
    y: {
      duration: 5,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut" as const,
    },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden py-section bg-grid">
      <div className="max-w-container-max mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full pt-12">
        {/* Left Text Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1 bg-primary/5 rounded-full border border-primary/10"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-label-caps font-heading text-primary tracking-widest font-bold">
              AI-POWERED • FUTURE-READY • HUMAN-FIRST
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-display-xl tracking-tight leading-[1.1] text-on-surface"
          >
            We Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              AI-Powered
            </span>{" "}
            Digital Solutions
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            variants={itemVariants}
            className="text-body-lg font-sans text-on-surface-variant max-w-xl leading-relaxed"
          >
            From intelligent automation to scalable enterprise software — we help businesses
            innovate, automate, and grow with state-of-the-art technology.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto"
          >
            <Link href="#contact" className="w-full sm:w-auto">
              <Button className="primary-gradient-btn w-full sm:w-auto px-12 py-6 rounded-full text-white font-bold text-body-lg flex items-center justify-center gap-2 border-none cursor-pointer">
                Book a Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="#services" className="w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full sm:w-auto px-12 py-6 rounded-full border border-outline text-on-surface font-bold text-body-lg hover:bg-surface-container transition-all flex items-center justify-center gap-2 cursor-pointer h-12"
              >
                Explore Services
                <Rocket className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Illustration Column */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative group flex justify-center items-center"
        >
          {/* Ambient Glow */}
          <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>

          {/* Isometric Floating Image */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={floatTransition}
            className="w-full max-w-[540px] relative z-10"
          >
            <img
              className="w-full h-auto drop-shadow-2xl select-none"
              alt="Futuristic AI data center and neural network core 3D illustration"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpArvuPkfEYLQmKUeupxfnyn_rDf8frdJ7G3kBzZYD-rg40HYpON1pf3dmzuRrAs_FiGHml0G7-MzaQtV71hhXvJWAO6pY5rVhkfMDbVa6PsORpD7C1z55SniF3tuh090fAh8h-tKV0H_bc8hTxDZVJiguss5-Hv30NbgVd2qwIIXPY_1v8pKf7dGd2pvOsdaZLg_3gzP12O77ZVQXEDnu6v03UOdFs1ERX6ZAyjMX1SAIgVnn0zekUHOyBpJaBq9y17WYdEOMcEE"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Background Decorative Blur Circle */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
