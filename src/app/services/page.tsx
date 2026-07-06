"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Bot,
  Cpu,
  Globe,
  Smartphone,
  Cloud,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const bentoServices = [
  {
    title: "Web Applications",
    description: "Next-gen web platforms built for speed, SEO, and massive scale.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcKmDnh27y1qeU6NDs4ak-p2Qtccb9y2HoLgxmpF98i4XYoGuPjnhPWEwMW494sXj6WblXCrgbzPOECcyz99Eyz4xtE_iKPbJvZT-aFyHikuW_9byFpIZvGSNARHZccgWscUzLyHg5e4H6MLJV8pF9JnZx8xV4YT1127OSwtAqO8KtW0ZE4pjaZ7EMkzhxH5GoYRLc2UxfOqX-5Kb7x51EqGJT5Pk_a7Ed_3bDisVhpGjHHNlaZdgO4ki9pUEUHHWB8TNwEJrmWEI",
  },
  {
    title: "Mobile Applications",
    description: "Native-feel performance for iOS and Android with integrated AI features.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCR87O17jVMZL13M44_G-rKjNFa8qk7e77Ojk5Mt8aN0rNdpUNFPzXNh_h1sdPMWqaLRl8OgqJm8a_2xVUSb8iUE-Q09zEC0Cy1Jau3wz3e0MrrvCKoAX0vqIusxG3Tf4wWmMGRoK1Fm3LPxP4qDqABMtoTgtwhmTONxJV6gO9XlIJ0Aw2umUYUIfE0tc6Eey4MIRcPJuKD0rmpKWAy9GaCm5URCpw2ne7QpzyTQ9TekS8qOWcFCY4jotTcKfR1q4FzDs_6maRhoHA",
  },
  {
    title: "SaaS Development",
    description: "End-to-end multi-tenant product development with recurring billing engines.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD23d-AT0eLE9fki6UMOLKt2xvgO1mika_XLnZoxIOaMjswhEB7ZHmMBgtB3TxoO18RDOf8f5yF5tzPONO961syoxDVZxwTUqg0Hd5daNV0liBSiUexKGQXk0JyTa-vwmMDIzFO0_CcOvkCe_0T5XecjVLo6Ezf_ZS2OGMcdxlfhh90TFmkEwDKnd0cXRUTlemhR7vcgZ0nPAmyu5RdZI7fnbvZVe3eqsV9IZjfKpQToRzUsjIK4b7vESZm8DXzOd0Dc4ZW5aNxGUY",
  },
];

export default function ServicesPage() {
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
        <section className="relative overflow-hidden bg-grid py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="z-10 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary-fixed/30 border border-primary-fixed rounded-full text-primary font-heading text-label-caps tracking-widest font-bold uppercase">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Intelligent Software for the Future
              </div>
              <h1 className="font-heading text-display-xl lg:text-[72px] leading-tight text-on-surface">
                Powering Progress <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Through Intelligence
                </span>
              </h1>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
                We architect high-performance digital ecosystems that leverage the full potential of
                artificial intelligence to scale your enterprise operations.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="#services">
                  <Button className="primary-gradient-btn px-8 py-4 rounded-xl text-white font-bold text-body-lg border-none cursor-pointer h-12">
                    Explore All Services
                  </Button>
                </Link>
                <Link href="/#portfolio">
                  <Button
                    variant="outline"
                    className="border border-outline-variant px-8 py-4 rounded-xl text-on-surface font-semibold hover:bg-surface-container transition-colors cursor-pointer h-12"
                  >
                    View Case Studies
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full flex justify-center"
            >
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10"></div>
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10"></div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="w-full max-w-xl"
              >
                <img
                  className="w-full h-auto drop-shadow-2xl select-none"
                  alt="3D isometric digital node ecosystem networks"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR1B_xJjohh1dKUWHxEVdBoKwQ2l3Uw7yiLI17SkuxU_jVIbrRZ12LLYad7VqXA8pvp78vVcAXkBYFi1hTJxYA4s4ylhzLjDFKJJDdEsy_7HVVPiqOoJdXaLX3eDR63CAb2SMEhr0xSFmJK9RqCiKKwVwzom45rITLKq_T6caPs3g9O55wyhKcru7jG0clKbuQ9IhR97LZ_WhRB9iYqSEaG7gY5WgQHhA2GKihkonhVQEuBXBcuRnsn5Yab9Yka1Ugt_rfA9-2pR0"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Deep-Dives Sections */}
        <section className="py-24 bg-surface-container-lowest" id="services">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
              <span className="font-heading text-label-caps text-primary uppercase font-bold block">
                Service Deep-Dives
              </span>
              <h2 className="font-heading text-headline-lg font-bold text-on-surface">
                Specialized Engineering Domains
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
                Our cross-functional teams specialize in building the backbone of modern digital
                organizations.
              </p>
            </div>

            {/* 1. AI Chatbots */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-24">
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="order-2 md:order-1 relative w-full flex justify-center"
              >
                <div className="w-full max-w-xl bg-surface rounded-2xl p-8 shadow-md border border-outline-variant/30">
                  <img
                    className="w-full h-auto select-none rounded-xl"
                    alt="AI Chatbots hub isometric layout"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-PvGF-NSh0aV3ratShNXrR9KtZZU0nqlhTWxxAjgBJMiE9AZzEdBGUts7aGktZSMn7wBNbZ5BkmZFNjy3r8t9pa8aer86VgOFyxsrgnTY5vsv6HGkl8EbLXbETkHzqRIJHj_vIFNxF2R9jT9FB5pgcsC3QVMew8GyUn6mFmvdf26PtSkzB38Uw1_gnn5K94A3vX2g-b3i3GWONt-OH94IqqES0AxvGx8MjN_yr_RNbcSTlw2d4LvNL0DGPjdK-QJRZaqpNXEOlPY"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="order-1 md:order-2 space-y-6"
              >
                <div className="w-12 h-12 bg-primary-container/20 rounded-xl flex items-center justify-center text-primary">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-headline-lg font-bold text-on-surface">
                  AI Chatbots & Agents
                </h3>
                <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
                  We develop Large Language Model (LLM) powered agents that go beyond simple script-following. Our bots understand context, sentiment, and user intent to drive meaningful conversion.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-on-surface font-sans text-body-md">
                      24/7 autonomous customer handling
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-on-surface font-sans text-body-md">
                      Multi-platform CRM integration (Salesforce, HubSpot)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-on-surface font-sans text-body-md">
                      Custom RAG (Retrieval Augmented Generation) capabilities
                    </span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all"
                  >
                    View Workflow
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* 2. AI Automation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-24">
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="w-12 h-12 bg-secondary-container/20 rounded-xl flex items-center justify-center text-secondary">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-headline-lg font-bold text-on-surface">
                  Enterprise AI Automation
                </h3>
                <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
                  Eliminate manual friction points. Our automation engines handle everything from intelligent document processing to complex cross-app data synchronization.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-on-surface font-sans text-body-md">
                      Intelligent OCR and Data Extraction
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-on-surface font-sans text-body-md">
                      Dynamic workflow optimization via AI
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-on-surface font-sans text-body-md">
                      Legacy system API bridge construction
                    </span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 text-secondary font-bold hover:gap-4 transition-all"
                  >
                    View Workflow
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="relative w-full flex justify-center"
              >
                <div className="w-full max-w-xl bg-surface rounded-2xl p-8 shadow-md border border-outline-variant/30">
                  <img
                    className="w-full h-auto select-none rounded-xl"
                    alt="Enterprise AI automation gearboxes layout"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhvwlT6KJTb3RyMmO9EtgiWRgYlSKNwmhmZlMT4pw35ThewH7fMqnYoAGwbQyqgNNz2UaMjHr97efbhDka53wRT4P6COkVuBoGSY1TG6sSAdEKg44VTktsa_kL0a7019_TAEadkgGk7Vpn7YQUpFfJxNkVS6GlLI4FGYwyfGP7ia4LaT2ZFPZd7djn-dXif5xCbTSVIdlV7QQalv6wAV-QYtJY2-_97tNDdb1_FKMYEvdcwG3S68h33s0QI8XJ9kyVLX4Pvc_a6vo"
                  />
                </div>
              </motion.div>
            </div>

            {/* Bento Grid for Rest of Services */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-8"
            >
              {bentoServices.map((service, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-surface p-8 rounded-2xl border border-outline-variant/20 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white flex items-center justify-center p-4">
                      <img
                        className="w-full h-full object-contain select-none"
                        alt={service.title}
                        src={service.image}
                      />
                    </div>
                    <h4 className="font-heading text-headline-md font-bold text-on-surface">
                      {service.title}
                    </h4>
                    <p className="text-on-surface-variant font-sans text-body-md leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-6">
                    <Link href="/#contact">
                      <Button
                        variant="link"
                        className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all p-0 h-auto cursor-pointer"
                      >
                        Details
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Process Banner */}
        <section className="py-16 bg-primary text-white overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#ffffff 0.5px, transparent 0.5px)",
              backgroundSize: "24px 24px",
            }}
          ></div>
          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 w-full">
            <div className="space-y-3">
              <h2 className="font-heading text-headline-lg font-bold">
                Our Methodical Approach
              </h2>
              <p className="text-primary-container text-body-lg font-sans max-w-xl leading-relaxed">
                We blend agile velocity with enterprise-grade stability. Every line of code is
                written with your long-term success in mind.
              </p>
            </div>
            <Link href="/#process">
              <Button className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-body-lg hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer h-12 border-none shrink-0">
                See Our Process
              </Button>
            </Link>
          </div>
        </section>

        {/* Start Your Digital Transformation CTA */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-surface-container rounded-[40px] py-20 px-8 border border-outline-variant/20 shadow-xl max-w-4xl mx-auto space-y-6 dark:bg-surface-container-lowest"
            >
              <div className="inline-flex items-center gap-xs px-4 py-1 bg-secondary-fixed/50 border border-secondary-fixed rounded-full text-on-secondary-fixed font-heading text-[10px] font-bold tracking-widest uppercase">
                Launch Your Vision
              </div>
              <h2 className="font-heading text-display-xl lg:text-[42px] font-bold text-on-surface">
                Start Your Digital Transformation
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                Ready to build the software that defines your industry? Partner with FRAMEBYGIRJU to
                architect your AI-powered future today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <Link href="/#contact">
                  <Button className="primary-gradient-btn px-8 py-4 rounded-xl text-white font-bold text-body-lg shadow-lg border-none cursor-pointer h-12">
                    Book a Free Consultation
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button className="bg-white border border-outline-variant px-8 py-4 rounded-xl text-on-surface font-semibold hover:bg-surface transition-colors shadow-sm cursor-pointer h-12">
                    Contact Sales
                  </Button>
                </Link>
              </div>

              {/* Brands Row */}
              <div className="pt-8 flex justify-center items-center gap-12 grayscale opacity-50 select-none flex-wrap">
                <span className="font-heading text-xl font-bold tracking-wider">TECH_INC</span>
                <span className="font-heading text-xl font-bold tracking-wider">DATA_LABS</span>
                <span className="font-heading text-xl font-bold tracking-wider">NEXT_LEVEL</span>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
