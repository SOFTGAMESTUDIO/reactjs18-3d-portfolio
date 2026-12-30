# Livesh — 3D Static Portfolio

![Developed by Soft Game Studio](https://img.shields.io/badge/Developed%20by-Soft%20Game%20Studio-6D28D9?style=for-the-badge)
![Developer Livesh](https://img.shields.io/badge/Developer-Livesh-915EFF?style=for-the-badge)
![Open Source Project Managed](https://img.shields.io/badge/Open%20Source-Project%20Managed-10B981?style=for-the-badge)
![License MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?logo=typescript&logoColor=white)
![React 18](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-0.161-000000?logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.2-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white)

## 📝 Description

**Livesh — 3D Static Portfolio** is a responsive, interactive 3D portfolio website built with React 18, TypeScript, Three.js, and Tailwind CSS. Designed as a **100% static** personal showcase for **Livesh**, it highlights experience, tools, work samples, testimonials, and contact/education information tailored to **Sales** and **Data Entry** roles—without requiring any backend server, database, or third-party form API.

- **Developed by:** Soft Game Studio
- **Developer:** Livesh
- **Open Source Project Management:** Managed and maintained as an open-source project by **Soft Game Studio**

## 👤 Profile & Portfolio Details

| Field | Details |
| :--- | :--- |
| **Name** | Livesh |
| **Role Focus** | Sales Executive & Data Entry Specialist |
| **Core Areas** | Sales & Lead Generation, High-Speed Data Entry, CRM & Database Management, Excel & Sales Reporting |
| **Email** | `livesh.contact@gmail.com` |
| **Phone No** | `+91 98765 43210` |
| **Address** | 42, Sector 14, MG Road, Gurugram, Haryana - 122001, India |
| **Education** | • Bachelor of Commerce (B.Com) — University of Delhi (2018 – 2021)<br>• Diploma in Computer Applications (DCA) & Tally ERP (2019)<br>• Higher Secondary Certificate (12th — Commerce) — CBSE Board (2018) |

> All personal contact details, work history, and samples can be customized in [`src/constants/config.ts`](src/constants/config.ts) and [`src/constants/index.ts`](src/constants/index.ts).

<details><summary><b>Folder Structure</b></summary>

```bash
reactjs18-3d-portfolio/
├── src/
│   ├── App.tsx
│   ├── globals.css
│   ├── main.tsx
│   ├── vite-env.d.ts
│   ├── assets/
│   │   ├── company/
│   │   │   └── *.svg
│   │   ├── tech/
│   │   │   └── *.svg
│   │   ├── *.{png,svg}
│   │   └── index.ts
│   ├── components/
│   │   ├── atoms/
│   │   │   └── Header.tsx
│   │   ├── canvas/
│   │   │   ├── Ball.tsx
│   │   │   ├── Computers.tsx
│   │   │   ├── Earth.tsx
│   │   │   ├── Stars.tsx
│   │   │   └── index.ts
│   │   ├── layout/
│   │   │   ├── Loader.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Feedbacks.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Tech.tsx
│   │   │   └── Works.tsx
│   │   └── index.ts
│   ├── constants/
│   │   ├── config.ts
│   │   ├── index.ts
│   │   └── styles.ts
│   ├── hoc/
│   │   ├── SectionWrapper.tsx
│   │   └── index.ts
│   ├── types/
│   │   └── index.d.ts
│   └── utils/
│       └── motion.ts
├── public/
│   ├── desktop_pc/
│   ├── planet/
│   ├── logo.png
│   └── logo.svg
├── .eslintrc.cjs
├── .prettierrc.cjs
├── index.html
├── LICENSE
├── package.json
├── postcss.config.cjs
├── README.md
├── tailwind.config.cjs
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.js
```

</details>

## 📖 Table of Contents

- [Description](#-description)
- [Profile & Portfolio Details](#-profile--portfolio-details)
- [Key Features](#-key-features)
- [Technologies Used](#-technologies-used)
- [Get Started](#-get-started)
  - [Prerequisites](#-prerequisites)
  - [Installation and Run Locally](#-installation-and-run-locally)
  - [Scripts](#-scripts)
- [Deployment](#-deployment)
- [Credits & Acknowledgements](#-credits--acknowledgements)
- [License](#-license)

## 🌟 Key Features

- **Purely Static Architecture:** Zero backend dependencies, zero `.env` configuration, and fast static builds ready for any CDN or static host.
- **Interactive 3D Visuals:** Three.js / React Three Fiber 3D desktop model in the hero section, floating 3D tool spheres, rotating 3D Earth canvas, and animated starfield background.
- **Sales & Data Entry Career Showcase:** Dedicated sections for Overview & Core Services, Work Experience timeline, Tools & Skills, Static Work Samples, and Manager Testimonials.
- **Static Contact & Education Card:** Clean details card displaying Name, Email (`mailto:`), Phone No (`tel:`), Address, and Basic Education Details alongside the 3D Earth view.

## ✨ Technologies Used

- [TypeScript](https://www.typescriptlang.org/) — Typed superset of JavaScript for safer, maintainable code.
- [React 18](https://react.dev/) — Component-based UI library.
- [Vite](https://vitejs.dev/) — Fast frontend build tool and development server.
- [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) — 3D WebGL scenes and models.
- [Framer Motion](https://www.framer.com/motion/) — Smooth section and card animations.
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling framework.
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/) — Linting and consistent formatting.

[![Technologies Used](https://skillicons.dev/icons?i=ts,vite,react,threejs,tailwind)](https://skillicons.dev)

## 🧰 Get Started

### 📋 Prerequisites

Make sure you have the following installed locally:

- [Node.js](https://nodejs.org/en/) (v18+ recommended)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/downloads)

### ⚙️ Installation and Run Locally

1. **Clone the repository:**

```bash
git clone <repository-url>
cd reactjs18-3d-portfolio
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start the local development server:**

```bash
npm run dev
```

4. **Open in your browser:**

Visit [http://localhost:5173](http://localhost:5173) to view the portfolio locally.

> No environment variables (`.env`) or external API keys are required—this project runs completely statically out of the box.

### 📜 Scripts

All available scripts are defined in `package.json`:

| Script | Action |
| :--- | :--- |
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts local Vite dev server at `localhost:5173` |
| `npm run build` | Type-checks and builds the static production bundle to `./dist/` |
| `npm run preview` | Serves the `./dist/` production build locally |
| `npm run lint` | Runs ESLint across TypeScript/TSX files |
| `npm run ts:check` | Runs TypeScript type checking (`tsc --noEmit`) |

## 🚀 Deployment

Because this portfolio is 100% static, you can deploy the `./dist/` folder produced by `npm run build` to any static hosting provider:

- **Manual / Static Host (GitHub Pages, Cloudflare Pages, cPanel, S3):**
  ```bash
  npm run build
  ```
  Upload the generated `dist/` directory.
- **Vercel:** Connect the repository, choose **Vite** as the framework preset, build command `npm run build`, and output directory `dist`.
- **Netlify:** Connect the repository, set build command `npm run build`, and publish directory `dist`.

## 💎 Credits & Acknowledgements

- **Developed by:** **Soft Game Studio**
- **Developer:** **Livesh**
- **Open Source Project Management:** **Soft Game Studio**
- **Upstream Open-Source Template & Libraries:**
  - Original React 18 3D Portfolio template by [Liron Abutbul (`ladunjexa`)](https://github.com/ladunjexa/reactjs18-3d-portfolio) & [JavaScript Mastery](https://www.jsmastery.pro/)
  - [Three.js](https://threejs.org/), [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/), [Drei](https://github.com/pmndrs/drei)
  - [Framer Motion](https://www.framer.com/motion/), [Tailwind CSS](https://tailwindcss.com/)
  - [React Vertical Timeline Component](https://www.npmjs.com/package/react-vertical-timeline-component), [React Parallax Tilt](https://www.npmjs.com/package/react-parallax-tilt), [Maath](https://www.npmjs.com/package/maath)

## 📋 License

This project is open-source software managed by **Soft Game Studio** and licensed under the **MIT License** — see the [LICENSE](LICENSE) file for full details.
