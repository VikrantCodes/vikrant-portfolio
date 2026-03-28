"use client";

import { useInView } from "react-intersection-observer";
import { Trophy, Star, FileText, Zap } from "lucide-react";

const achievements = [
  {
    icon: <Trophy size={22} />,
    title: "#1 TryHackMe Leaderboard",
    subtitle: "July 2024 Monthly Rankings",
    description:
      "Reached the #1 position on TryHackMe's monthly leaderboard — a competitive cybersecurity learning platform — demonstrating consistent dedication to offensive security skills.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    glow: "hover:shadow-amber-500/10",
    badge: "🏆 #1",
  },
  {
    icon: <FileText size={22} />,
    title: "Published Research Paper",
    subtitle: "Unauthorised Activity Detection",
    description:
      "Co-authored and published an implementation paper on detecting unauthorised user activity using machine learning — presented at institute level.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    glow: "hover:shadow-emerald-500/10",
    badge: "📄 Published",
  },
  {
    icon: <Star size={22} />,
    title: "7 Live Pentest Projects",
    subtitle: "DevSecura Cyber Security",
    description:
      "Successfully executed 7 real-world penetration testing engagements across multiple industries, covering the full recon-to-report cycle independently.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    glow: "hover:shadow-blue-500/10",
    badge: "🔐 7 Projects",
  },
  {
    icon: <Zap size={22} />,
    title: "Full Stack + Security Hybrid",
    subtitle: "Rare Dual Domain Expertise",
    description:
      "One of few developers with hands-on production web development experience AND penetration testing credentials — able to build and audit the same systems.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    glow: "hover:shadow-purple-500/10",
    badge: "⚡ Unique Profile",
  },
];

export default function Achievements() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="achievements" className="py-28 px-6 relative">
      <div className="absolute right-10 top-1/2 w-72 h-72 bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div
        ref={ref}
        className="max-w-6xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="text-purple-400 font-mono text-sm">06.</span>
          <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">Achievements</span>
        </div>

        <h2
          className="text-4xl sm:text-5xl font-bold mb-6 section-title"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Notable <span className="gradient-text">highlights</span>
        </h2>
        <p className="text-zinc-500 mb-14 max-w-xl">
          Milestones that define my professional journey so far.
        </p>

        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className={`group relative p-6 rounded-2xl bg-[#0f0f0f] border ${a.border} hover:shadow-xl ${a.glow} transition-all duration-300 card-hover`}
              style={{
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${a.bg} ${a.color} flex-shrink-0`}>
                  {a.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3
                      className="text-zinc-100 font-semibold"
                      style={{ fontFamily: "Syne, sans-serif" }}
                    >
                      {a.title}
                    </h3>
                    <span className="text-xs font-mono text-zinc-600 flex-shrink-0 mt-0.5 bg-white/[0.03] px-2 py-0.5 rounded-full border border-white/[0.05]">
                      {a.badge}
                    </span>
                  </div>
                  <p className={`text-sm font-medium mb-3 ${a.color}`}>{a.subtitle}</p>
                  <p className="text-zinc-500 text-sm leading-relaxed">{a.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
