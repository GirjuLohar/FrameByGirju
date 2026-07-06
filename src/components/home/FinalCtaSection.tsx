"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    interest: "AI Chatbots",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting proposal form:", formState);
    alert(`Thank you ${formState.name}! We've received your request and will get back to you shortly.`);
    setFormState({
      name: "",
      email: "",
      interest: "AI Chatbots",
      description: "",
    });
  };

  return (
    <section className="py-section" id="contact">
      <div className="max-w-container-max mx-auto px-6">
        <div className="relative bg-inverse-surface rounded-xxl p-12 md:p-16 overflow-hidden">
          {/* Subtle top-left gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/25 to-transparent pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Heading + Partners */}
            <div className="space-y-6">
              <h2 className="font-heading text-display-xl lg:text-[54px] font-extrabold text-white leading-tight">
                Ready to Innovate?
              </h2>
              <p className="text-body-lg text-surface-variant/80 font-sans leading-relaxed max-w-lg">
                Let's discuss how AI can transform your business processes and unlock new growth
                opportunities.
              </p>

              {/* Partners section */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full border-2 border-inverse-surface bg-surface-dim flex items-center justify-center text-xs font-bold text-on-surface select-none">
                    AI
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-inverse-surface bg-surface-container-high flex items-center justify-center text-xs font-bold text-on-surface select-none">
                    UI
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-inverse-surface bg-surface-variant flex items-center justify-center text-xs font-bold text-on-surface select-none">
                    ML
                  </div>
                </div>
                <span className="text-white font-heading font-bold text-body-lg">
                  Join 50+ innovative partners
                </span>
              </div>
            </div>

            {/* Right Column: Contact Card Form */}
            <div className="bg-white rounded-xl p-6 shadow-2xl dark:bg-surface-container-lowest">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-label-caps font-heading text-on-surface-variant text-[11px] font-bold tracking-wider block">
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full p-2 rounded-lg border border-outline-variant/60 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-on-surface dark:bg-surface-container-low"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-label-caps font-heading text-on-surface-variant text-[11px] font-bold tracking-wider block">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full p-2 rounded-lg border border-outline-variant/60 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-on-surface dark:bg-surface-container-low"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-label-caps font-heading text-on-surface-variant text-[11px] font-bold tracking-wider block">
                    INTERESTED IN
                  </label>
                  <select
                    value={formState.interest}
                    onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                    className="w-full p-2 rounded-lg border border-outline-variant/60 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-on-surface dark:bg-surface-container-low cursor-pointer"
                  >
                    <option value="AI Chatbots">AI Chatbots</option>
                    <option value="Custom SaaS">Custom SaaS</option>
                    <option value="Automation">Automation</option>
                    <option value="Web Development">Web Development</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-label-caps font-heading text-on-surface-variant text-[11px] font-bold tracking-wider block">
                    TELL US ABOUT YOUR PROJECT
                  </label>
                  <textarea
                    placeholder="Briefly describe your goals..."
                    rows={3}
                    required
                    value={formState.description}
                    onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                    className="w-full p-2 rounded-lg border border-outline-variant/60 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-on-surface dark:bg-surface-container-low"
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  className="w-full primary-gradient-btn py-4 rounded-lg text-white font-bold text-body-lg border-none cursor-pointer h-12 flex items-center justify-center"
                >
                  Get My Free Proposal
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
