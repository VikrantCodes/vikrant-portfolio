"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowDown, Shield, Code2, Cpu } from "lucide-react";

const roles = [
  "Full Stack Developer",
  "Cybersecurity Engineer",
  "Penetration Tester",
  "Freelance Developer",
  "UI/UX Designer",
];

const floatingBadges = [
  { icon: <Shield size={14} />, label: "#1 TryHackMe", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/5" },
  { icon: <Code2 size={14} />, label: "React & Vue.js", color: "text-blue-400 border-blue-500/30 bg-blue-500/5" },
  { icon: <Cpu size={14} />, label: "Pentest Expert", color: "text-purple-400 border-purple-500/30 bg-purple-500/5" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      } else if (!isDeleting && charIndex === current.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20"
    >
      {/* Ambient orbs */}
      <div className="orb w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-900/20" />
      <div className="orb w-[300px] h-[300px] top-20 left-10 bg-violet-800/10" />
      <div className="orb w-[200px] h-[200px] bottom-40 right-20 bg-purple-700/15" />

      <div className="relative z-10 max-w-5xl w-full text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/25 bg-purple-500/5 text-purple-300 text-xs font-mono mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          Available for freelance & full-time roles
        </div>

        {/* Main heading */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          <span className="text-zinc-100">Hi, I'm{" "}</span>
          <span className="gradient-text">Vikrant</span>
          <br />
          <span className="text-zinc-100">Phadte</span>
        </h1>

        {/* Typewriter role */}
        <div className="flex items-center justify-center gap-2 mb-8 h-10">
          <span className="text-zinc-500 font-mono text-sm">~/</span>
          <span
            className="text-xl sm:text-2xl text-purple-300 font-mono font-light"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            {displayed}
            <span className="typing-cursor" />
          </span>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          CS student from{" "}
          <span className="text-zinc-200 font-medium">Goa, India</span> building
          secure, scalable digital products. I break things (ethically) and
          build them better — at the intersection of{" "}
          <span className="text-purple-300">web development</span> &{" "}
          <span className="text-purple-300">cybersecurity</span>.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/30 active:scale-95"
          >
            View My Work
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-zinc-300 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/5 font-semibold text-sm transition-all duration-200"
          >
            <Mail size={15} />
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-16">
          {[
            { icon: <Github size={18} />, href: "https://github.com/VikrantCodes", label: "GitHub" },
            { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/vikrantphadte", label: "LinkedIn" },
            { icon: <Mail size={18} />, href: "mailto:vikrantphadte@gmail.com", label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 rounded-xl border border-white/[0.07] bg-white/[0.02] text-zinc-500 hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5 flex items-center justify-center transition-all duration-200"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Floating skill badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {floatingBadges.map((b) => (
            <span
              key={b.label}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium font-mono ${b.color}`}
            >
              {b.icon}
              {b.label}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 text-zinc-600 animate-bounce">
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
    </section>
  );
}
