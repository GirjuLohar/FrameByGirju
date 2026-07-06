"use client";

import Link from "next/link";
import { Globe, Share2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-bright dark:bg-inverse-surface border-t border-outline-variant/20 pt-16 pb-6">
      <div className="max-w-container-max mx-auto px-6">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Brand info */}
          <div className="space-y-4">
            <span className="font-heading text-headline-md font-extrabold text-on-surface dark:text-surface-bright block">
              FRAMEBYGIRJU
            </span>
            <p className="font-sans text-body-md text-on-surface-variant dark:text-on-tertiary-fixed-variant leading-relaxed">
              Premium AI Software Studio building high-performance digital solutions for the enterprise.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-surface-container hover:bg-primary hover:text-white transition-all flex items-center justify-center text-on-surface-variant dark:bg-surface-container-high"
                aria-label="Website"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-surface-container hover:bg-primary hover:text-white transition-all flex items-center justify-center text-on-surface-variant dark:bg-surface-container-high"
                aria-label="Share"
              >
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4">
            <h5 className="font-heading font-bold text-on-surface dark:text-surface-bright text-body-lg">
              Navigation
            </h5>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/#portfolio"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="space-y-4">
            <h5 className="font-heading font-bold text-on-surface dark:text-surface-bright text-body-lg">
              Resources
            </h5>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
                >
                  Whitepapers
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated Column */}
          <div className="space-y-4">
            <h5 className="font-heading font-bold text-on-surface dark:text-surface-bright text-body-lg">
              Stay Updated
            </h5>
            <p className="text-sm text-on-surface-variant dark:text-on-tertiary-fixed-variant">
              Weekly insights on AI and Enterprise software.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-1 mt-2"
            >
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full bg-surface-container border border-outline-variant/30 rounded-lg focus:ring-1 focus:ring-primary text-sm px-4 py-2 outline-none dark:bg-surface-container-high text-on-surface"
              />
              <Button
                type="submit"
                className="bg-primary text-white p-2 rounded-lg hover:bg-primary-container transition-colors border-none cursor-pointer flex items-center justify-center shrink-0"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-outline-variant/10 gap-4">
          <span className="text-body-md text-on-surface-variant dark:text-on-tertiary-fixed-variant">
            &copy; {currentYear} FRAMEBYGIRJU AI Software Studio. All rights reserved.
          </span>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link
              href="#"
              className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
            >
              Cookie Policy
            </Link>
            <Link
              href="#"
              className="text-on-surface-variant dark:text-on-tertiary-fixed-variant hover:text-primary transition-colors text-body-md"
            >
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
