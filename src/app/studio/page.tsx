"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Cpu,
  Layers,
  Palette,
  Terminal,
  Type,
  ChevronRight,
  Code,
  Sparkles,
  Smartphone,
  Play,
  RotateCcw,
} from "lucide-react";

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<"colors" | "typography" | "components" | "playground">("colors");
  const [sandboxCount, setSandboxCount] = useState(0);
  const [sandboxScale, setSandboxScale] = useState(1);

  const codeSnippet = `// Next.js 16 & React 19 Design Token Integration
import { motion } from "framer-motion";

export function PremiumCard({ title, children }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      className="p-8 rounded-2xl bg-white border border-outline-variant/30 shadow-xl"
    >
      <h3 className="font-heading text-xl font-bold">{title}</h3>
      <p className="text-on-surface-variant font-sans">{children}</p>
    </motion.div>
  );
}`;

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-20 bg-background text-on-surface">
        {/* Studio Hero */}
        <section className="relative overflow-hidden py-16 md:py-24 border-b border-outline-variant/20">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-secondary-container/10 border border-secondary-container/20 rounded-full text-secondary font-heading text-label-caps tracking-widest font-bold uppercase text-[10px]">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                STUDIO PRECISION
              </div>
              <h1 className="font-heading text-display-xl lg:text-[72px] leading-tight text-on-surface">
                Architecting <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Digital Precision
                </span>
              </h1>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
                Explore the design tokens, visual principles, and interactive components that form the foundation of our AI Software Studio's premium engineering.
              </p>
              <div className="flex gap-4">
                <a href="#specification">
                  <Button className="primary-gradient-btn px-8 py-4 rounded-xl text-white font-bold h-12 border-none cursor-pointer">
                    Explore Specifications
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Live Code Terminal */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full flex justify-center"
            >
              <div className="w-full max-w-xl bg-inverse-surface text-inverse-on-surface rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/30 font-mono text-sm leading-relaxed p-6">
                <div className="flex items-center justify-between pb-4 border-b border-outline/30 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  </div>
                  <span className="text-xs text-on-surface-variant font-sans">TokenConfig.tsx</span>
                </div>
                <pre className="text-xs md:text-sm text-green-400 overflow-x-auto whitespace-pre-wrap font-mono">
                  {codeSnippet}
                </pre>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Specification Dashboard */}
        <section className="py-24 bg-surface-container-low" id="specification">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-heading text-headline-lg font-bold text-on-surface">
                Design System Specification
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                Adhering to a strict geometric grid and light-speed aesthetic to build expensive-feeling digital ecosystems.
              </p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex justify-start md:justify-center border-b border-outline-variant/30 mb-12 overflow-x-auto gap-2 -mx-6 px-6 md:mx-0 md:px-0">
              {[
                { id: "colors", label: "Colors & Palettes", icon: Palette },
                { id: "typography", label: "Typography Scales", icon: Type },
                { id: "components", label: "Component Specs", icon: Layers },
                { id: "playground", label: "Sandbox Playground", icon: Terminal },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 font-heading font-bold text-sm border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      activeTab === tab.id
                        ? "border-primary text-primary"
                        : "border-transparent text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[400px]">
              {activeTab === "colors" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  {/* Brand Colors */}
                  <div className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-6 dark:bg-surface-container-lowest">
                    <h3 className="font-heading text-xl font-bold flex items-center gap-2">
                      <span className="w-2 h-4 bg-primary rounded-full"></span>
                      Brand Colors
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">Primary Blue</p>
                          <p className="font-mono text-xs text-on-surface-variant">#0041c8</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-secondary shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">Secondary Purple</p>
                          <p className="font-mono text-xs text-on-surface-variant">#5300c4</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-secondary-container shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">AI Core Violet</p>
                          <p className="font-mono text-xs text-on-surface-variant">#6e04ff</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Surface Palette */}
                  <div className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-6 dark:bg-surface-container-lowest">
                    <h3 className="font-heading text-xl font-bold flex items-center gap-2">
                      <span className="w-2 h-4 bg-secondary rounded-full"></span>
                      Surfaces & System
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">Lowest Surface (Card)</p>
                          <p className="font-mono text-xs text-on-surface-variant">#ffffff</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-surface-container-low border border-outline-variant/30 shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">Low Surface (Bento)</p>
                          <p className="font-mono text-xs text-on-surface-variant">#f2f4f6</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-surface-container border border-outline-variant/30 shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">Container Base</p>
                          <p className="font-mono text-xs text-on-surface-variant">#eceef0</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Neutrals */}
                  <div className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-6 dark:bg-surface-container-lowest">
                    <h3 className="font-heading text-xl font-bold flex items-center gap-2">
                      <span className="w-2 h-4 bg-tertiary rounded-full"></span>
                      Neutrals & Text
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-on-surface shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">On-Surface Black</p>
                          <p className="font-mono text-xs text-on-surface-variant">#191c1e</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-on-surface-variant shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">On-Surface Variant Grey</p>
                          <p className="font-mono text-xs text-on-surface-variant">#434656</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-outline shadow-inner"></div>
                        <div>
                          <p className="font-bold text-sm text-on-surface">Outline Border</p>
                          <p className="font-mono text-xs text-on-surface-variant">#737688</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "typography" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-8 dark:bg-surface-container-lowest"
                >
                  <div className="space-y-4 pb-6 border-b border-outline-variant/20">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-primary">Manrope / 72px / 800</span>
                      <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">display-xl</span>
                    </div>
                    <p className="font-heading text-display-xl text-on-surface leading-none">
                      Studio Precision System
                    </p>
                  </div>

                  <div className="space-y-4 pb-6 border-b border-outline-variant/20">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-secondary">Manrope / 48px / 700</span>
                      <span className="text-xs bg-secondary/10 text-secondary px-3 py-1 rounded-full font-bold">headline-lg</span>
                    </div>
                    <p className="font-heading text-headline-lg text-on-surface">
                      Highly structured bento layouts.
                    </p>
                  </div>

                  <div className="space-y-4 pb-6 border-b border-outline-variant/20">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-tertiary">Inter / 18px / 400</span>
                      <span className="text-xs bg-tertiary/10 text-tertiary px-3 py-1 rounded-full font-bold">body-lg</span>
                    </div>
                    <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
                      We don't do "one-offs." We integrate into your business as a strategic technical arm, ensuring sustained growth through AI evolution.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-on-surface">JetBrains Mono / 14px / 400</span>
                      <span className="text-xs bg-surface-container-high text-on-surface px-3 py-1 rounded-full font-bold">code-sm</span>
                    </div>
                    <p className="font-mono text-code-sm text-primary leading-normal">
                      const activeState = (id) =&gt; themeData.find(t =&gt; t.id === id);
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === "components" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  {/* Button Library */}
                  <div className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-6 dark:bg-surface-container-lowest">
                    <h3 className="font-heading text-xl font-bold">Interactive Buttons</h3>
                    <div className="flex flex-col gap-4">
                      <div>
                        <p className="text-xs text-on-surface-variant font-mono mb-2">primary-gradient-btn</p>
                        <Button className="primary-gradient-btn px-8 py-3 rounded-xl text-white font-bold border-none cursor-pointer flex items-center gap-2">
                          Primary Action
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                      <div>
                        <p className="text-xs text-on-surface-variant font-mono mb-2">outline-btn</p>
                        <Button
                          variant="outline"
                          className="border border-outline-variant px-8 py-3 rounded-xl text-on-surface font-semibold hover:bg-surface-container transition-colors cursor-pointer h-12"
                        >
                          Secondary Details
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Card Elevations */}
                  <div className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-6 dark:bg-surface-container-lowest">
                    <h3 className="font-heading text-xl font-bold">Tonal Cards Elevation</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 shadow-sm text-center">
                        <p className="font-bold text-sm">Level 1: Resting</p>
                        <p className="text-xs text-on-surface-variant mt-1">Soft shadow boundary</p>
                      </div>
                      <motion.div
                        whileHover={{ y: -8, scale: 1.01 }}
                        className="p-6 rounded-2xl bg-white border border-outline-variant/40 shadow-xl text-center cursor-default"
                      >
                        <p className="font-bold text-sm text-primary">Level 2: Hover</p>
                        <p className="text-xs text-on-surface-variant mt-1">Y-axis -8px lift effect</p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "playground" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-sm space-y-8 dark:bg-surface-container-lowest"
                >
                  <div className="flex justify-between items-center flex-wrap gap-4 border-b border-outline-variant/20 pb-6">
                    <div>
                      <h3 className="font-heading text-xl font-bold">Interactive UI Sandbox</h3>
                      <p className="text-sm text-on-surface-variant mt-1">Directly modify states to verify components responsiveness.</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          setSandboxCount((prev) => prev + 1);
                          setSandboxScale((prev) => prev + 0.05);
                        }}
                        className="bg-primary text-white font-semibold rounded-lg px-4 h-10 border-none cursor-pointer"
                      >
                        Scale Up
                      </Button>
                      <Button
                        onClick={() => {
                          setSandboxCount(0);
                          setSandboxScale(1);
                        }}
                        variant="outline"
                        className="border border-outline-variant text-on-surface font-semibold rounded-lg px-4 h-10 hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-center p-12 bg-surface-container-low rounded-xl border border-outline-variant/20 overflow-hidden min-h-[250px]">
                    <motion.div
                      animate={{ scale: sandboxScale }}
                      className="bg-white p-8 rounded-2xl shadow-xl border border-outline-variant/30 text-center max-w-sm"
                    >
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                        <Cpu className="w-6 h-6 animate-pulse" />
                      </div>
                      <h4 className="font-heading text-lg font-bold text-on-surface">Interactive Node</h4>
                      <p className="text-xs text-on-surface-variant mt-2 font-mono">Count: {sandboxCount} / Scale: {sandboxScale.toFixed(2)}x</p>
                      <p className="text-sm text-on-surface-variant mt-3 font-sans">Click "Scale Up" to see Framer Motion orchestrating transitions in real-time.</p>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
