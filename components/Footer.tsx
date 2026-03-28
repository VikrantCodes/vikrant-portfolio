"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/[0.05]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-800/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + copy */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-sm" style={{ fontFamily: "Syne, sans-serif" }}>
              VP
            </div>
            <div>
              <div className="text-zinc-300 text-sm font-semibold" style={{ fontFamily: "Syne, sans-serif" }}>Vikrant Phadte</div>
              <div className="text-zinc-600 text-xs font-mono">Developer & Security Engineer</div>
            </div>
          </div>

          {/* Center text */}
          <p className="text-zinc-600 text-xs font-mono text-center">
            Built with Next.js · Tailwind CSS · Framer Motion
            <br />
            © {new Date().getFullYear()} Vikrant Phadte — All rights reserved
          </p>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Github size={16} />, href: "https://github.com/VikrantCodes", label: "GitHub" },
              { icon: <Linkedin size={16} />, href: "https://linkedin.com/in/vikrantphadte", label: "LinkedIn" },
              { icon: <Mail size={16} />, href: "mailto:vikrantphadte@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg border border-white/[0.07] text-zinc-600 hover:text-purple-400 hover:border-purple-500/30 flex items-center justify-center transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-8 h-8 rounded-lg border border-white/[0.07] text-zinc-600 hover:text-purple-400 hover:border-purple-500/30 flex items-center justify-center transition-all duration-200 ml-1"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
