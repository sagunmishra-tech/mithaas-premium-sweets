# MITHAAS – The Art of Indian Sweets

A luxury, award-inspired editorial web experience celebrating the timeless craft of Indian mithai—built strictly with **HTML5, CSS3, Vanilla JavaScript, GSAP, ScrollTrigger, and ScrollToPlugin**.

## Features

- **Cinematic Hero Experience**: Character-by-character GSAP headline reveal (*"Har Mithaas Mein Chhupi Hai Ek Kahaani"*), floating boondi & golden particle canvas, mouse parallax, and a rotating Motichoor Laddu centerpiece.
- **Magic of Motichoor (Scroll-Synced Laddu Explosion)**: Pinned GSAP ScrollTrigger choreography where the Motichoor Laddu rotates in 3D space, trembles, fractures into 320+ shaded boondi pearls on a high-DPI canvas, drifts in slow motion, and reassembles in a radiant golden glow.
- **Chashni Experience**: Interactive and scroll-triggered golden sugar syrup pour over Gulab Jamun with concentric liquid ripples, glossy sheen sweeps, and floating droplets.
- **Jalebi Spiral Animation**: Self-drawing SVG concentric spiral path animation paired with continuous rotation, travelling golden highlight, falling chashni droplets, and counter-rotating geometric rings.
- **Signature Sweets Horizontal Gallery**: GSAP ScrollTrigger pinned horizontal showcase featuring Motichoor Laddu, Kaju Katli, Gulab Jamun, Jalebi, Rasmalai, Peda, Soan Papdi, and Milk Cake—complete with interactive **Explore** modals, dynamic portion pricing, and a **Curated Tasting Box** drawer.
- **Kaju Katli Geometric Jewel**: Multi-directional diamond pieces flying into mosaic formation around a central jewel with sweeping silver *varq* reflections.
- **Ingredient Story, Heritage Storytelling, Festive Collection & Testimonials**: Staggered ingredient convergence, editorial parallax photography, 3D festive hampers, animated testimonials, and a burgundy footer with newsletter validation and smooth back-to-top navigation.

## Tech Stack

- HTML5 (Semantic structure & accessible ARIA landmarks)
- CSS3 (Custom properties, fluid typography, responsive Grid/Flexbox, `prefers-reduced-motion` support)
- Vanilla JavaScript (ES6+)
- GSAP 3.12.5 (`gsap`, `ScrollTrigger`, `ScrollToPlugin` via CDN)

## Project Structure

```text
mithaas-premium-sweets/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── animations.js
│   └── main.js
├── assets/
│   └── images/
│       ├── festive-box.jpg
│       ├── gulab-jamun.jpg
│       ├── jalebi.jpg
│       ├── kaju-katli.jpg
│       ├── milk-cake.jpg
│       ├── motichoor-laddu-hero.jpg
│       ├── peda.jpg
│       ├── rasmalai.jpg
│       ├── soan-papdi.jpg
│       └── story-artisan.jpg
├── .gitignore
└── README.md
```

## Local Preview

Open `index.html` with any static HTTP server (e.g. VS Code Live Server, `npx serve`, or PowerShell HTTP listener) to preview locally.
