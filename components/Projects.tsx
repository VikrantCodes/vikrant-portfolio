"use client";

import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, Lock } from "lucide-react";

const projects = [
  {
    title: "Unauthorised Activity Detection",
    description:
      "Research implementation and published paper on detecting unauthorised user activity using machine learning and behavioural analysis. Presented at institute level.",
    tags: ["Python", "ML", "Security", "Research"],
    type: "Research Paper",
    typeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    gradient: "from-amber-950/50 to-transparent",
    border: "border-amber-900/20 hover:border-amber-700/30",
    links: { github: "#", live: null },
  },
  {
    title: "DevSecura Website",
    description:
      "Led UI/UX design in Figma and built responsive React components for the DevSecura cybersecurity company website. Focused on modern dark aesthetics and performance.",
    tags: ["React", "Figma", "CSS", "Axearc"],
    type: "Web App",
    typeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    gradient: "from-blue-950/50 to-transparent",
    border: "border-blue-900/20 hover:border-blue-700/30",
    links: { github: "#", live: "https://devsecura.in" },
  },
  {
    title: "Travel & Events Platform",
    description:
      "Built event pages, tour pages, and a travel itinerary feature for a web platform at AppBuddy Consultancy. Developed with Vue.js and Express.js with an emphasis on SEO and user experience.",
    tags: ["Vue.js", "Express.js", "Node.js", "SEO"],
    type: "Web App",
    typeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    gradient: "from-emerald-950/50 to-transparent",
    border: "border-emerald-900/20 hover:border-emerald-700/30",
    links: { github: "#", live: null },
  },
  {
    title: "Pentest Report Automation Tool",
    description:
      "Internal tool developed to streamline the generation of penetration testing reports — automating reconnaissance, vulnerability assessment, and attack surface documentation.",
    tags: ["Python", "Automation", "Pentest", "CLI"],
    type: "Security Tool",
    typeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    gradient: "from-rose-950/50 to-transparent",
    border: "border-rose-900/20 hover:border-rose-700/30",
    links: { github: "#", live: null },
  },
  {
    title: "Personal Portfolio v1",
    description:
      "Earlier iteration of personal portfolio built with HTML, CSS, and vanilla JavaScript. Showcased early freelance and development work.",
    tags: ["HTML", "CSS", "JavaScript"],
    type: "Portfolio",
    typeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    gradient: "from-purple-950/50 to-transparent",
    border: "border-purple-900/20 hover:border-purple-700/30",
    links: { github: "#", live: "#" },
  },
  {
    title: "Freelance Client Projects",
    description:
      "Multiple web applications delivered for small business clients — responsive landing pages, e-commerce features, contact systems, and minor security hardening.",
    tags: ["React", "Next.js", "Tailwind", "Freelance"],
    type: "Freelance",
    typeColor: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    gradient: "from-violet-950/50 to-transparent",
    border: "border-violet-900/20 hover:border-violet-700/30",
    links: { github: null, live: null },
  },
];

function ProjectCard({ p, index }: { p: (typeof projects)[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`relative p-6 rounded-2xl bg-gradient-to-br ${p.gradient} bg-[#0f0f0f] border transition-all duration-300 group cursor-default ${p.border}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease ${(index % 3) * 0.1}s, transform 0.6s ease ${(index % 3) * 0.1}s, border-color 0.3s`,
        background: "#0f0f0f",
      }}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${p.gradient} opacity-40`} />
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-medium ${p.typeColor}`}>
            {p.type}
          </span>
          <div className="flex gap-2">
            {p.links.github && (
              <a
                href={p.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg text-zinc-600 hover:text-zinc-300 hover:bg-white/5 transition-colors"
              >
                <Github size={15} />
              </a>
            )}
            {p.links.live ? (
              <a
                href={p.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg text-zinc-600 hover:text-zinc-300 hover:bg-white/5 transition-colors"
              >
                <ExternalLink size={15} />
              </a>
            ) : (
              !p.links.github && (
                <span className="p-1.5 rounded-lg text-zinc-700" title="Private / NDA">
                  <Lock size={15} />
                </span>
              )
            )}
          </div>
        </div>

        <h3
          className="text-zinc-100 font-semibold text-lg mb-2 group-hover:text-white transition-colors"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          {p.title}
        </h3>

        <p className="text-zinc-500 text-sm leading-relaxed mb-5">{p.description}</p>

        <div className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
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
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-purple-400 font-mono text-sm">05.</span>
            <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">Projects</span>
          </div>

          <h2
            className="text-4xl sm:text-5xl font-bold mb-6 section-title"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="text-zinc-500 mb-14 max-w-xl">
            From research papers to production web apps and security tools —
            each project has taught me something new.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
