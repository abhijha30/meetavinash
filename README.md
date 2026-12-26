# Avinash Kumar Jha — Portfolio Cockpit 3D

**Turning Curiosity into Capability.**

Interactive 3D space cockpit portfolio for **Avinash Kumar Jha** (AI Student — MAAIE at NIEPA · Cloud & Generative AI Enthusiast · AWS Student Builder Community Leader · Google Student Ambassador · AWS Certified AI Practitioner · GDG Noida Volunteer · Video Editor · Hindi Poet).

Built with **Next.js 16**, **React 19**, **TypeScript**, **Three.js (WebGPU + WebGL2 fallback)**, **GSAP**, **Zustand**, **Tailwind CSS v4**, and **Bun**.

## Highlights

- **Interactive 3D Opening & Playable Cockpit:** Explore space with the 3D astronaut, fly around the black hole, board the ship, and dock onto 6 planets: **About**, **Experience**, **Projects**, **Skills**, **Poetry (मनमौजी)**, and **Contact**.
- **Scroll-Driven 3D Project Flight:** Smooth camera fly-through across featured projects including **Cloud 101 (AWS SBGL)**, **GDG Noida — Video Editor & Trailers**, **GDG Noida Volunteer Directory**, **BhashaShrota**, **GateFlow**, **AI in Education (NIEPA)**, and **Beyond Hallucinations Keynote**.
- **Dedicated Poetry Section:** Interactive Hindi poetry & shayari showcase for **मनमौजी (Manmauji)** on both the landing page (`#poetry`) and inside the 3D cockpit.
- **Zero Chatbot / Zero Required Secrets:** No OpenAI API key needed — deploys cleanly on Vercel out of the box.

## Local Development

```bash
bun install
cp .env.example .env.local
bun run dev
```

Open `http://localhost:3000`.

## Quality Checks & Build

```bash
bun run check   # Biome + TypeScript + Bun tests
bun run build   # Generates Tailwind/CSS tokens + Next.js production build
bun run start
```

## Deploy to Vercel

1. Push this repository to GitHub (`abhijha30`).
2. Import the repository at **vercel.com/new**.
3. `vercel.json` automatically configures `bun install` and `bun run build`.
4. Optionally set `NEXT_PUBLIC_BASE_URL` to your live Vercel URL (e.g., `https://beabhi.vercel.app`).

## Customizing Your Photos & Poetry

- **Portrait & Avatar:** Replace `public/landing-v2/identity/avinash-portrait.webp` (`960×1200`) and `public/landing-v2/avinash-avatar.webp` (`200×200`) with your own photographs.
- **Poetry:** Edit `lib/data/poetry.ts` to add or update poems from **मनमौजी**.
- **Resume PDF:** Replace `public/resume/cv-en.pdf` and `public/resume/cv-it.pdf` whenever you update your CV.
