"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    title: "Discover & Plan",
    description: "We understand your business challenges, define goals, and create a comprehensive technical roadmap.",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description: "Our team creates intuitive UI/UX designs and interactive prototypes to visualize the perfect solution.",
  },
  {
    number: "03",
    title: "Build & Integrate",
    description: "We build scalable, secure, and high-performance solutions using modern, clean code practices.",
  },
  {
    number: "04",
    title: "Deploy & Support",
    description: "We deploy, monitor, and continuously optimize for long-term success and technological edge.",
  },
];

export function ProcessSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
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
    <section className="py-section bg-surface-container-lowest overflow-hidden" id="process">
      <div className="max-w-container-max mx-auto px-6">
        {/* Main Grid: Info + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-12">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="text-label-caps font-heading text-primary tracking-[0.2em] font-bold block">
              OUR APPROACH
            </span>
            <h2 className="font-heading text-headline-lg font-bold leading-tight">
              A Proven Process.<br />
              <span className="text-primary">Real Results.</span>
            </h2>
            <p className="text-body-lg text-on-surface-variant font-sans leading-relaxed max-w-lg">
              We follow a collaborative, transparent, and agile process to deliver exceptional
              software that drives long-term success for your organization.
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                className="px-6 py-2 rounded-full border border-outline font-bold hover:bg-surface-container transition-all flex items-center gap-1 cursor-pointer"
              >
                See Our Process
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center"
          >
            <div className="absolute -inset-10 bg-primary/5 rounded-full blur-3xl opacity-60"></div>
            <img
              className="relative z-10 w-full h-auto max-w-[500px] select-none"
              alt="Isometric representation of the 3D development process"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpnuttAOtKUvQUenKDSAMjPD4ev8oAff5_M-S6a95xjrP9bOj52NBOm0CjFgv2FSPEV8aMKDujMakuTIPkRXu1BHOygxJCGmpbhn7PVG1xFSV27mdiiFo5FubCySm_VsOGErGjhJC8J88xpmsooN34YBX9DZWbw4BB-Xyxh-K5gxVGxzPDnkFMioyJoo3wo5AlsXt_5W7nTqq-XJojTc3ad027dM1lfii7OTslOg7u5hfuMda6oCTZ9xAMplZCSXMBAf6G9a9cja8"
            />
          </motion.div>
        </div>

        {/* Steps Grid (Desktop Horizontal, Mobile Stacked) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 relative"
        >
          {/* Connector Line (Desktop Only) */}
          <div className="absolute top-1/3 left-2 right-2 h-[1px] bg-outline-variant/30 hidden lg:block z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="relative bg-white p-6 rounded-xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-md z-10"
            >
              {/* Number Circle */}
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm mb-4 shadow-md shadow-primary/20">
                {step.number}
              </div>
              <h4 className="font-heading text-body-lg font-bold text-on-surface mb-2">
                {step.title}
              </h4>
              <p className="text-on-surface-variant text-sm font-sans leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
