import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikrant Phadte — Developer & Security Engineer",
  description:
    "Portfolio of Vikrant Phadte — Full Stack Developer, Cybersecurity Engineer, and Freelancer from Goa, India. #1 TryHackMe, Vue.js, React, Pentest.",
  keywords: [
    "Vikrant Phadte",
    "Full Stack Developer",
    "Cybersecurity",
    "React",
    "Vue.js",
    "Penetration Testing",
    "Goa",
    "India",
    "Freelancer",
  ],
  authors: [{ name: "Vikrant Phadte" }],
  openGraph: {
    title: "Vikrant Phadte — Developer & Security Engineer",
    description:
      "Full Stack Developer & Cybersecurity Engineer from Goa, India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080808] text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
