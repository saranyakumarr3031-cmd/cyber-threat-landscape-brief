# Cyber Threat Landscape Brief

An educational cybersecurity awareness website for students and small businesses, built with React, Vite, Tailwind CSS and Lucide icons.

## Features
- Five common threats (phishing, malware and ransomware, password attacks, social engineering, data breaches) explained in simple English
- Real-world cases from IBM, Verizon DBIR, CISA, Microsoft and ENISA, with clickable links
- Practical protection guide for students and small businesses
- "Think Before You Click!" awareness poster with PNG and PDF download
- Responsive glassmorphism design, no backend, no API keys

## Run locally
```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the build
```

## Deploy on Vercel
Push to GitHub, import the repository at vercel.com/new, keep the detected Vite settings and click Deploy.

## Project structure
```
src/
  components/  Navbar, Hero, Threats, Cases, Protection, Poster, References, About, Footer
  data/        content.js (all text, statistics and links)
  utils/       poster.js (PNG and PDF export)
```

## Sources
See the References section of the site. Figures refer to the report edition named.
