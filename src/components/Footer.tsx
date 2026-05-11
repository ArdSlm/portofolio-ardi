"use client";

import { Mail, Link2, AtSign, ArrowUp } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-gray-950 dark:bg-gray-950 text-gray-400 py-12 px-4 sm:px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-xs">
                A
              </span>
              <span className="font-semibold text-white">{personalInfo.name}</span>
            </div>
            <p className="text-sm text-gray-500">{personalInfo.title}</p>
          </div>

          {/* Center: Social */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-amber-500 flex items-center justify-center transition-colors"
              aria-label="Email"
            >
              <Mail size={16} className="text-gray-400 hover:text-white" />
            </a>
            <a
              href={personalInfo.linkedin !== "[perlu dilengkapi]" ? personalInfo.linkedin : "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Link2 size={16} className="text-gray-400 hover:text-white" />
            </a>
            <a
              href={personalInfo.github !== "[perlu dilengkapi]" ? personalInfo.github : "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-600 flex items-center justify-center transition-colors"
              aria-label="GitHub"
            >
              <AtSign size={16} className="text-gray-400 hover:text-white" />
            </a>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-amber-500 flex items-center justify-center transition-colors group"
              aria-label="Back to top"
            >
              <ArrowUp size={16} className="text-gray-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
