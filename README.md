# Rohit Rai — Video Editor Portfolio

> **"I turn raw footage into stories that hit."**  
> Premium, high-retention video editor portfolio built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, and **GSAP**.

---

## 🎬 Overview

This portfolio showcases the creative post-production work of **Rohit Rai**, specializing in:
- High-retention pacing and multi-cam narrative flow for top YouTube creators.
- Investigative financial & economic long-form documentaries with archival storytelling.
- Dynamic 3D map cartography, motion graphics, and kinetic typography.
- Commercial case studies and high-tempo sports analytics breakdown.

---

## ✨ Features & Architecture

- **Cinematic Dark Aesthetic**: Obsidian black `#0B0D0E`, charcoal slate `#141719`, crisp white typography, and vibrant electric amber `#F59E0B` & cyan `#06B6D4` accents.
- **Dynamic Work Carousels**:
  - **Creators Carousel**: Interactive showcase with dual navigation (custom SVG arrows + step indicators) with live video backdrop and Seekho brand tile.
  - **Best Work Showcase**: Hero-grade carousel with direct video playback and expandable video player modal.
- **Interactive About Section**:
  - Profile image with live playback and status badge.
  - **3 Core Philosophy Pillars**: *Cinematic Pacing*, *Retention-First Architecture*, and *Sonic Impact*.
  - **Animated Milestone Counters**: 700+ Videos Edited, 20+ Clients, 3+ Years, 15M+ Views.
- **Filterable Projects Grid**: Multi-category filter (`All`, `Documentary`, `Finance`, `Shorts`, `Commercial`, `Motion Design`) with video playback modals.
- **Tools & Workflow Ecosystem**: Visual mastery cards for Adobe Premiere Pro, After Effects, DaVinci Resolve, Photoshop, and Audition with dynamic software logos.
- **High-Conversion Contact Section**: Fast-inquiry form with copy-email triggers and social links.
- **Custom Shutter R Branding**: High-resolution bespoke aperture/camera shutter monogram badge in the navigation bar.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- [Git](https://git-scm.com/) and [Git LFS](https://git-lfs.com/) (for video files)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/rohit-portfolio.git
   cd rohit-portfolio
   ```

2. **Initialize Git LFS** (to pull video assets):
   ```bash
   git lfs install
   git lfs pull
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Deploying to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. Create a new repository on [GitHub](https://github.com/new) named `rohit-portfolio`.
2. Push your local repository to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/rohit-portfolio.git
   git branch -M main
   git push -u origin main
   ```
3. Log in to [Vercel Dashboard](https://vercel.com/dashboard).
4. Click **"Add New..."** > **"Project"** and select your GitHub repository.
5. Vercel will automatically detect **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**.

---

### Option 2: Deploy via Vercel CLI

1. Run the Vercel deployment command:
   ```bash
   npx vercel
   ```
2. Follow the interactive prompts to link your project and deploy.
3. For production release:
   ```bash
   npx vercel --prod
   ```

---

## 📁 Project Structure

```
rohit-portfolio/
├── .gitattributes          # Git LFS tracking for media assets
├── .gitignore              # Ignored files, dependencies, build caches
├── index.html              # HTML entry point with metadata & fonts
├── package.json            # Scripts & dependencies
├── tsconfig.json           # TypeScript configuration
├── vercel.json             # Vercel SPA routing configuration
├── vite.config.ts          # Vite build & plugin settings
├── public/
│   ├── favicon.svg         # Shutter R SVG favicon
│   ├── seekho-logo.png     # Seekho brand partner logo
│   ├── images/             # Profile & portrait photos
│   └── videos/             # Portfolio demo video reels (.mp4)
└── src/
    ├── App.tsx             # Main page layout & navigation
    ├── main.tsx            # React DOM entry
    ├── index.css           # Tailwind CSS imports & animations
    ├── types/              # TypeScript interface definitions
    ├── data/
    │   └── portfolioData.ts # Data source for projects, creators, tools, stats
    └── components/
        ├── layout/         # Navbar, Footer, Container
        ├── sections/       # Hero, Creators, About, BestWork, Projects, Tools, Contact
        └── ui/             # ShutterRLogo, VideoModal, Badges, Buttons
```

---

## 📄 License
Private Portfolio Project — All Rights Reserved.
