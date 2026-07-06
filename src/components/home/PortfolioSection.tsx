"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
  {
    title: "Fintech AI Assistant",
    description: "Intelligent wealth management platform with predictive analytics.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTb5aOEtbgPu2d_OBGhhig80wWJjKgz7RXV3-o-36fHSe_yCz8eqYxvpRERCikhfUs8pj5LP-HA96jPEdb7Djao843LW0MGfCM8C8AfVE4_d_6XMm-2uTOkm9k4ehF6qse0ypDyU_jWh_D4lY7sj6nh1FaqkmcIkg4uRDUUJBOTNPjKixI7yOHksexg8b7xHCw8sewpPWDi1yk3GizP7vsyooWeUcQxSI2T7lHLhPkNbcRVdq2ybnw7osSSg7hGVpeUyCvIYmZ1hw",
    link: "#",
  },
  {
    title: "HealthTech Diagnostic Core",
    description: "Machine learning powered diagnostic tools for modern radiology.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtmAAywt-72gq1TLs-sSJ16h6kjcdfXjO4JXtPWoEVdJVcEmInQvPRvGhB2OQRkzaOpMcD_6tJoj-mmmvd0WWRTBwoN9SutRG5ngDAWqoX547rxKmY-JOltcBsl1FcVyyRWnPHFdrPknvCIXagLUBNqx2D_6y2ZEQH2UMLhj7mAoccgjWgl4z4qywDWaUuvE_bVIFqBCEuEEak7DusyT61Lk2F0ZYXi0d7jJyc5TBwBvPxuXM2yHaUKeVdDPMv8vXLPWstRGZjCFY",
    link: "#",
  },
];

export function PortfolioSection() {
  return (
    <section className="py-section bg-surface" id="portfolio">
      <div className="max-w-container-max mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div className="space-y-4">
            <span className="text-label-caps font-heading text-primary tracking-[0.2em] font-bold block">
              PORTFOLIO
            </span>
            <h2 className="font-heading text-headline-lg font-bold text-on-surface">
              Impactful Digital Products
            </h2>
          </div>
          <Button
            variant="outline"
            className="px-6 py-2 rounded-full border border-outline font-bold hover:bg-surface-container transition-all cursor-pointer h-10 shrink-0"
          >
            View All Projects
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-xl bg-surface-container mb-4 aspect-video">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                  alt={project.title}
                  src={project.image}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white text-primary px-6 py-2 rounded-full font-bold shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    View Case Study
                  </span>
                </div>
              </div>
              {/* Headings */}
              <h4 className="font-heading text-headline-md font-semibold text-on-surface mb-1">
                {project.title}
              </h4>
              <p className="text-on-surface-variant text-body-md font-sans">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
