"use client";

import { useInView } from "react-intersection-observer";
import { Download, ExternalLink, FileText, Eye } from "lucide-react";

const cvHighlights = [
  { label: "Education", value: "B.E. Computer Engineering, SRIET Goa" },
  { label: "Experience", value: "Cybersecurity Intern + Web Dev Intern + Freelancer" },
  { label: "Key Skills", value: "React, Vue.js, Express.js, Penetration Testing, Figma" },
  { label: "Achievement", value: "#1 TryHackMe Leaderboard · Published Research" },
  { label: "Availability", value: "Open to full-time & freelance opportunities" },
  { label: "Location", value: "Goa, India — Remote Friendly" },
];

export default function Resume() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="resume" className="py-28 px-6 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-800/30 to-transparent" />

      <div
        ref={ref}
        className="max-w-5xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="text-purple-400 font-mono text-sm">07.</span>
          <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">Resume / CV</span>
        </div>

        <h2
          className="text-4xl sm:text-5xl font-bold mb-6 section-title"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          My <span className="gradient-text">résumé</span>
        </h2>
        <p className="text-zinc-500 mb-14 max-w-xl">
          A snapshot of my skills, experience, and education — ready to download.
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* CV preview card */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/20 to-violet-800/10 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-8 rounded-2xl bg-[#0f0f0f] border border-white/[0.06] group-hover:border-purple-500/30 transition-all">
              {/* Doc header */}
              <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/[0.06]">
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <FileText size={20} className="text-purple-400" />
                </div>
                <div>
                  <div className="text-zinc-100 font-semibold" style={{ fontFamily: "Syne, sans-serif" }}>Vikrant_Phadte_CV.pdf</div>
                  <div className="text-zinc-600 text-xs font-mono">Updated 2024 · 1 page</div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                {cvHighlights.map((h) => (
                  <div key={h.label} className="flex gap-3 text-sm">
                    <span className="text-zinc-600 w-24 flex-shrink-0 font-mono text-xs pt-0.5">{h.label}</span>
                    <span className="text-zinc-300">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — CTA and info */}
          <div>
            <h3
              className="text-2xl font-bold text-zinc-100 mb-4"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Get the full picture
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-8">
              My CV includes a detailed overview of my technical skills,
              internship experience, freelance work, academic achievements,
              and research publications.
            </p>

            <div className="space-y-3">
              <a
                href="/Vikrant_Phadte_CV.pdf"
                download
                className="group w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/30"
              >
                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                Download CV (PDF)
              </a>
              <a
                href="https://linkedin.com/in/vikrantphadte"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/[0.08] text-zinc-300 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/5 font-medium transition-all duration-200"
              >
                <ExternalLink size={16} />
                View LinkedIn Profile
              </a>
            </div>

            {/* Tip */}
            <div className="mt-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/15">
              <p className="text-zinc-500 text-xs leading-relaxed">
                <span className="text-purple-300 font-medium">💡 Pro tip:</span> Add your actual CV PDF to the{" "}
                <code className="font-mono bg-white/[0.06] px-1 rounded text-purple-300">/public</code> folder as{" "}
                <code className="font-mono bg-white/[0.06] px-1 rounded text-purple-300">Vikrant_Phadte_CV.pdf</code> to enable the download.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
