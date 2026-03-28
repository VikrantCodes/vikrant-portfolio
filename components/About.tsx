"use client";

import { useInView } from "react-intersection-observer";
import { MapPin, GraduationCap, Briefcase, Heart } from "lucide-react";

const stats = [
  { value: "7+", label: "Live Pentest Projects" },
  { value: "#1", label: "TryHackMe Leaderboard" },
  { value: "3+", label: "Years Coding" },
  { value: "5+", label: "Tech Stacks" },
];

const highlights = [
  {
    icon: <GraduationCap size={18} />,
    title: "Education",
    desc: "B.E. Computer Engineering @ Shree Rayeshwar Institute of Engineering & Information Technology, Shiroda, Goa",
  },
  {
    icon: <Briefcase size={18} />,
    title: "Experience",
    desc: "Cyber Security Intern @ DevSecura · Web Developer @ AppBuddy Consultancy · Freelancer",
  },
  {
    icon: <MapPin size={18} />,
    title: "Based In",
    desc: "Ponda, Goa, India 🇮🇳 — Open to remote & hybrid opportunities worldwide",
  },
  {
    icon: <Heart size={18} />,
    title: "Interests",
    desc: "CTF Competitions, Open Source, UI/UX Design, Security Research, Building SaaS products",
  },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-28 px-6">
      <div
        ref={ref}
        className="max-w-6xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}
      >
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-purple-400 font-mono text-sm">02.</span>
          <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">About Me</span>
        </div>

        <h2
          className="text-4xl sm:text-5xl font-bold mb-16 section-title"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          A bit about{" "}
          <span className="gradient-text">myself</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <div>
            <div className="space-y-5 text-zinc-400 leading-relaxed mb-10">
              <p>
                I'm a <span className="text-zinc-100 font-medium">Computer Engineering student</span> with a rare
                dual focus: I craft beautiful, performant web applications and
                systematically break them to make them more secure.
              </p>
              <p>
                At <span className="text-purple-300">DevSecura Cyber Security</span>, I executed 7 live
                penetration testing engagements spanning black-box, grey-box, and white-box
                methodologies — each backed by four comprehensive reports I authored myself.
                I ranked <span className="text-zinc-100 font-semibold">#1 on TryHackMe's monthly leaderboard</span> (July 2024).
              </p>
              <p>
                At <span className="text-purple-300">AppBuddy Consultancy</span>, I built SEO-optimised web
                features using <span className="text-zinc-200">Vue.js and Express.js</span>, shipping production-ready
                code while maintaining high quality through rigorous testing. I also contributed to the{" "}
                <span className="text-purple-300">DevSecura website</span> through Figma UI design and React development.
              </p>
              <p>
                Outside work, I take on <span className="text-zinc-100 font-medium">freelance projects</span> — from
                web apps to security assessments — and participate in CTF competitions to keep my
                edge sharp.
              </p>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-purple-500/20 transition-colors group"
                >
                  <div className="flex items-center gap-2 mb-2 text-purple-400 group-hover:text-purple-300 transition-colors">
                    {h.icon}
                    <span className="text-xs font-semibold uppercase tracking-wider">{h.title}</span>
                  </div>
                  <p className="text-zinc-500 text-xs leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stats + visual */}
          <div>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-6 rounded-2xl bg-gradient-to-br from-purple-950/40 to-transparent border border-purple-900/30 hover:border-purple-700/40 transition-all group"
                >
                  <div
                    className="text-4xl font-bold gradient-text mb-1 group-hover:scale-105 inline-block transition-transform"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-zinc-500 text-sm">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Identity card */}
            <div className="relative p-6 rounded-2xl bg-[#0f0f0f] border border-white/[0.06] overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-800/10 blur-2xl rounded-full" />

              <div className="flex items-start gap-4 mb-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-violet-800 flex items-center justify-center text-white text-xl font-bold flex-shrink-0" style={{ fontFamily: "Syne, sans-serif" }}>
                  VP
                </div>
                <div>
                  <div className="text-zinc-100 font-semibold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>Vikrant Phadte</div>
                  <div className="text-purple-400 text-sm font-mono">Dev & Security Engineer</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin size={11} className="text-zinc-600" />
                    <span className="text-zinc-500 text-xs">Goa, India</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Vue.js", "React", "Express.js", "Pentest", "Figma", "Node.js", "Python", "Linux"].map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/15 text-purple-300 text-xs font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
