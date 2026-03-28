"use client";

import { useInView } from "react-intersection-observer";

const skillCategories = [
  {
    name: "Frontend",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React.js", level: 85 },
      { name: "Vue.js", level: 80 },
      { name: "Next.js", level: 75 },
      { name: "HTML & CSS", level: 92 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    name: "Backend",
    color: "from-purple-500 to-violet-600",
    skills: [
      { name: "Node.js / Express.js", level: 80 },
      { name: "Python", level: 75 },
      { name: "REST APIs", level: 82 },
      { name: "MongoDB", level: 70 },
    ],
  },
  {
    name: "Cybersecurity",
    color: "from-rose-500 to-pink-600",
    skills: [
      { name: "Penetration Testing", level: 88 },
      { name: "Vulnerability Assessment", level: 85 },
      { name: "Report Writing", level: 90 },
      { name: "OWASP / Burp Suite", level: 82 },
      { name: "Linux & CLI", level: 85 },
    ],
  },
];

const techIcons = [
  { name: "React", emoji: "⚛️" },
  { name: "Vue.js", emoji: "💚" },
  { name: "Next.js", emoji: "▲" },
  { name: "Node.js", emoji: "🟢" },
  { name: "Express", emoji: "🚂" },
  { name: "Python", emoji: "🐍" },
  { name: "MongoDB", emoji: "🍃" },
  { name: "Figma", emoji: "🎨" },
  { name: "Linux", emoji: "🐧" },
  { name: "Git", emoji: "🔀" },
  { name: "Burp Suite", emoji: "🔐" },
  { name: "TryHackMe", emoji: "🏆" },
];

function SkillBar({ name, level, color, inView }: { name: string; level: number; color: string; inView: boolean }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-zinc-300 text-sm font-medium">{name}</span>
        <span className="text-zinc-500 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: inView ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-28 px-6 relative">
      {/* Ambient glow */}
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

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
          <span className="text-purple-400 font-mono text-sm">03.</span>
          <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">Skills</span>
        </div>

        <h2
          className="text-4xl sm:text-5xl font-bold mb-6 section-title"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          What I <span className="gradient-text">work with</span>
        </h2>
        <p className="text-zinc-500 mb-16 max-w-xl">
          My toolkit spans the full product cycle — from designing interfaces to
          shipping APIs to finding vulnerabilities.
        </p>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {skillCategories.map((cat) => (
            <div
              key={cat.name}
              className="p-6 rounded-2xl bg-[#0f0f0f] border border-white/[0.05] hover:border-purple-500/20 transition-all"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className={`w-1 h-5 rounded-full bg-gradient-to-b ${cat.color}`} />
                <span
                  className="text-zinc-100 font-semibold"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {cat.name}
                </span>
              </div>
              <div className="space-y-4">
                {cat.skills.map((sk) => (
                  <SkillBar
                    key={sk.name}
                    name={sk.name}
                    level={sk.level}
                    color={cat.color}
                    inView={inView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech bubble grid */}
        <div>
          <p className="text-zinc-500 text-sm font-mono tracking-wider uppercase mb-5">Tech I use</p>
          <div className="flex flex-wrap gap-3">
            {techIcons.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-purple-500/25 hover:bg-purple-500/5 transition-all group cursor-default"
              >
                <span className="text-base">{t.emoji}</span>
                <span className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors font-medium">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
