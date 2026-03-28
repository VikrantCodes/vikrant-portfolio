# Vikrant Phadte — Portfolio

A **Next.js 14** personal portfolio with a sleek black + purple theme, featuring animations, interactive sections, and a fully responsive layout.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
vikrant-portfolio/
├── app/
│   ├── globals.css          # Global styles, theme variables, animations
│   ├── layout.tsx           # Root layout with metadata & fonts
│   └── page.tsx             # Main page — assembles all sections
│
├── components/
│   ├── Navbar.tsx           # Fixed nav with active section tracking + mobile menu
│   ├── Hero.tsx             # Animated typewriter hero with floating badges
│   ├── About.tsx            # Bio, stats counters, identity card
│   ├── Skills.tsx           # Animated skill bars + tech grid
│   ├── Experience.tsx       # Timeline of work & education
│   ├── Projects.tsx         # Project cards with tags & links
│   ├── Achievements.tsx     # Notable highlights & awards
│   ├── Resume.tsx           # CV preview + download button
│   ├── Contact.tsx          # Contact form + social links
│   └── Footer.tsx           # Footer with scroll-to-top
│
├── public/
│   └── Vikrant_Phadte_CV.pdf  ← Add your CV here!
│
├── tailwind.config.ts       # Custom colors, fonts, animations
└── package.json
```

---

## ✏️ Customisation Guide

### Update your personal info

| File | What to change |
|------|---------------|
| `components/Hero.tsx` | Name, roles list, bio description, social links |
| `components/About.tsx` | Bio paragraphs, stats, education, location |
| `components/Skills.tsx` | Skill names, percentages, tech grid |
| `components/Experience.tsx` | Jobs, roles, bullet points, tags |
| `components/Projects.tsx` | Project titles, descriptions, GitHub/live links |
| `components/Achievements.tsx` | Awards, milestones |
| `components/Resume.tsx` | CV highlights, your email |
| `components/Contact.tsx` | Email, GitHub, LinkedIn handles |
| `app/layout.tsx` | SEO metadata, page title |

### Add your CV
Place your CV PDF in the `public/` folder:
```
public/Vikrant_Phadte_CV.pdf
```

### Change accent color
All purple/violet values are in `tailwind.config.ts` under `colors.accent` and in `globals.css`. To change to a different color, do a find-and-replace on:
- `purple` → your color name
- `#9333ea`, `#7c3aed`, `#c084fc` → your hex values

---

## 🌐 Deployment

### Vercel (Recommended — free)

```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the .next folder or connect your GitHub repo
```

### GitHub Pages (with static export)
In `next.config.mjs`, add:
```js
const nextConfig = {
  output: 'export',
};
```
Then run `npm run build` and deploy the `out/` folder.

---

## 📧 Contact Form Setup

The contact form currently simulates a submission. To make it functional, integrate one of:

- **EmailJS** (free, no backend): https://www.emailjs.com
- **Resend** (modern email API): https://resend.com
- **Formspree** (simple): https://formspree.io

Replace the `handleSubmit` function in `components/Contact.tsx`.

---

## 🎨 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: CSS + Intersection Observer
- **Icons**: Lucide React
- **Fonts**: Syne (display) + DM Sans (body) + JetBrains Mono
- **Language**: TypeScript

---

Built by Vikrant Phadte 🚀
# vikrant-portfolio
