"use client";

import { useInView } from "react-intersection-observer";
import { Briefcase, Shield, Code2, GraduationCap } from "lucide-react";

const experiences = [
  {
    type: "work",
    icon: <Shield size={16} />,
    role: "Cyber Security Intern",
    company: "DevSecura Cyber Security",
    period: "2024",
    color: "text-rose-400 border-rose-500/30 bg-rose-500/5",
    dotColor: "bg-rose-500",
    bullets: [
      "Executed 7 live penetration testing engagements (black-box, grey-box, white-box)",
      "Authored 4 comprehensive reports per project: recon, vuln assessment, attack surface & final pentest report",
      "Ranked #1 on TryHackMe monthly leaderboard — July 2024",
      "Contributed to the DevSecura website via Figma UI design & React development",
    ],
    tags: ["Pentest", "Burp Suite", "Report Writing", "React", "Figma"],
  },
  {
    type: "work",
    icon: <Code2 size={16} />,
    role: "Web Developer Intern",
    company: "AppBuddy Consultancy",
    period: "2023 – 2024",
    color: "text-blue-400 border-blue-500/30 bg-blue-500/5",
    dotColor: "bg-blue-500",
    bullets: [
      "Built SEO-optimised event pages, tour pages, and travel itinerary features",
      "Developed with Vue.js and Express.js in a production environment",
      "Contributed to quality assurance through meticulous testing workflows",
      "Improved platform user experience measurably with new component design",
    ],
    tags: ["Vue.js", "Express.js", "SEO", "Node.js", "REST API"],
  },
  {
    type: "work",
    icon: <Briefcase size={16} />,
    role: "Freelance Developer",
    company: "Self-Employed",
    period: "2022 – Present",
    color: "text-purple-400 border-purple-500/30 bg-purple-500/5",
    dotColor: "bg-purple-500",
    bullets: [
      "Delivered full-stack web projects for small businesses and startups",
      "Provided basic security assessments and hardening for client web apps",
      "Handled end-to-end delivery: UI design → development → deployment",
    ],
    tags: ["React", "Next.js", "Tailwind", "Freelance"],
  },
  {
    type: "education",
    icon: <GraduationCap size={16} />,
    role: "B.E. Computer Engineering",
    company: "Shree Rayeshwar Institute of Engineering & IT, Shiroda",
    period: "2021 – 2025",
    color: "text-amber-400 border-amber-500/30 bg-amber-500/5",
    dotColor: "bg-amber-400",
    bullets: [
      "Pursuing Bachelor of Engineering in Computer Science",
      'Published implementation paper: "Unauthorised Activity Detection"',
      "Active in cybersecurity labs, hackathons, and web development projects",
    ],
    tags: ["Computer Engineering", "Research", "Goa"],
  },
];

function ExperienceCard({ exp, index }: { exp: (typeof experiences)[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className="relative flex gap-6 md:gap-10"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.6s ease ${index * 0.15}s`,
      }}
    >
      {/* Timeline dot + line */}
      <div className="flex flex-col items-center flex-shrink-0 mt-1">
        <div
          className={`w-3 h-3 rounded-full ${exp.dotColor} ring-4 ring-[#080808] z-10 flex-shrink-0`}
        />
        <div className="w-px flex-1 bg-gradient-to-b from-purple-500/20 to-transparent mt-2" />
      </div>

      {/* Card */}
      <div className="pb-12 flex-1">
        <div className="p-6 rounded-2xl bg-[#0f0f0f] border border-white/[0.05] hover:border-purple-500/20 transition-all card-hover">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${exp.color}`}>
                  {exp.icon}
                  {exp.type === "education" ? "Education" : "Work"}
                </span>
              </div>
              <h3
                className="text-zinc-100 font-semibold text-lg"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {exp.role}
              </h3>
              <p className="text-purple-300 text-sm font-medium">{exp.company}</p>
            </div>
            <span className="text-zinc-600 text-sm font-mono bg-white/[0.03] px-3 py-1 rounded-full border border-white/[0.05]">
              {exp.period}
            </span>
          </div>

          {/* Bullets */}
          <ul className="space-y-2 mb-5">
            {exp.bullets.map((b, i) => (
              <li key={i} className="flex gap-2 text-zinc-400 text-sm leading-relaxed">
                <span className="text-purple-500 mt-1.5 flex-shrink-0">▸</span>
                {b}
              </li>
            ))}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {exp.tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-zinc-500 text-xs font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="py-28 px-6 relative">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-purple-900/8 blur-[100px] rounded-full pointer-events-none" />

      <div ref={ref} className="max-w-4xl mx-auto">
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-purple-400 font-mono text-sm">04.</span>
            <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">Experience</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl font-bold mb-16 section-title"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            My <span className="gradient-text">journey</span>
          </h2>
        </div>

        <div>
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
