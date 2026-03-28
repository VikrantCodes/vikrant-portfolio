"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle,
  MapPin,
  Clock,
} from "lucide-react";

const socialLinks = [
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    handle: "@vikrantphadte",
    href: "https://linkedin.com/in/vikrantphadte",
    color: "hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/5",
  },
  {
    icon: <Github size={18} />,
    label: "GitHub",
    handle: "@vikrantphadte",
    href: "https://github.com/VikrantCodes",
    color: "hover:text-zinc-100 hover:border-white/20 hover:bg-white/5",
  },
  {
    icon: <Mail size={18} />,
    label: "Email",
    handle: "vikrantphadte@gmail.com",
    href: "mailto:vikrantphadte@gmail.com",
    color: "hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5",
  },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send (replace with your email service)
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-800/30 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-900/8 blur-[120px] rounded-full pointer-events-none" />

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
          <span className="text-purple-400 font-mono text-sm">08.</span>
          <span className="text-zinc-600 font-mono text-xs tracking-widest uppercase">Contact</span>
        </div>

        <h2
          className="text-4xl sm:text-5xl font-bold mb-6 section-title"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Let's <span className="gradient-text">connect</span>
        </h2>
        <p className="text-zinc-500 mb-14 max-w-xl">
          Have a project in mind, need a security audit, or just want to say hi?
          I'm always open to interesting conversations.
        </p>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Left — info */}
          <div className="md:col-span-2 space-y-6">
            {/* Quick info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <MapPin size={16} className="text-purple-400 flex-shrink-0" />
                Ponda, Goa, India
              </div>
              <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <Clock size={16} className="text-purple-400 flex-shrink-0" />
                IST (UTC+5:30) — Usually replies within 24hrs
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse flex-shrink-0" />
                <span className="text-emerald-400 font-medium">Open to opportunities</span>
              </div>
            </div>

            <div className="h-px bg-white/[0.05]" />

            {/* Social cards */}
            <div className="space-y-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 p-3 rounded-xl border border-white/[0.06] text-zinc-400 transition-all duration-200 ${s.color}`}
                >
                  {s.icon}
                  <div>
                    <div className="text-xs font-medium text-zinc-500">{s.label}</div>
                    <div className="text-xs font-mono">{s.handle}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="md:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h3
                  className="text-2xl font-bold text-zinc-100 mb-2"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Message sent!
                </h3>
                <p className="text-zinc-500">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-6 text-purple-400 text-sm hover:text-purple-300 transition-colors"
                >
                  Send another message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-2 block">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-zinc-200 placeholder-zinc-600 text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-zinc-200 placeholder-zinc-600 text-sm transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-2 block">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-zinc-200 placeholder-zinc-600 text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-2 block">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project, opportunity, or question..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-zinc-200 placeholder-zinc-600 text-sm transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/30"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  )}
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
