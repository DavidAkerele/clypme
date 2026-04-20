<div align="center">
  <img src="public/clypme-logo.webp" alt="ClypMe Logo" width="150" />

  <h1>ClypMe Landing Page</h1>

  <p>
    <strong>A high-fidelity, production-ready landing page for ClypMe.</strong>
  </p>

</div>

## 📖 Overview

This repository contains the source code for the ClypMe landing page. Designed with a high-contrast, premium dark-themed aesthetic, it serves to effectively highlight the platform's core value: frictionless, real-time collective photo sharing for events. 

The application is built with modern web development practices, featuring dynamic 3D galleries, smooth scroll animations, and a polished user interface.

## ✨ Features

- **High-Fidelity UI**: A sleek, dark-themed design with vibrant orange-red accents, embodying a premium "retail-ready" brand identity.
- **Interactive 3D Gallery**: An engaging, cinema-quality "Living Gallery" built with Three.js (`@react-three/fiber`), showcasing dynamic lighting, shader effects, and elegant motion.
- **Responsive Design**: Flawless experience across desktop, tablet, and mobile devices.
- **Performant Animations**: Silky smooth interactions powered by `framer-motion` and custom scroll hooks.
- **Component-Driven**: Built with a modular architecture using `shadcn-ui` components and `Tailwind CSS` for rapid UI development.

## 🛠 Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Rendering**: [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to get the project up and running locally.

### Prerequisites

Ensure you have the following installed on your machine:
- Node.js (v18 or higher recommended)
- `npm`, `yarn`, `pnpm`, or `bun`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/DavidAkerele/clypme.git
   cd "Clyp Landing Design"
   ```

2. **Install dependencies:**
   Using `bun` (recommended):
   ```bash
   bun install
   ```
   Or using npm/yarn:
   ```bash
   npm install
   # or
   yarn install
   ```

### Running the Development Server

Start the Vite development server:

```bash
bun run dev
```

The application will be accessible at `http://localhost:8080` (or another port if 8080 is taken).

## 📜 Available Scripts

- `bun run dev`: Starts the local development server.
- `bun run build`: Builds the application for production.
- `bun run preview`: Locally previews the production build.
- `bun run lint`: Runs ESLint to catch and fix code issues.

## 🤝 Contributing

We welcome contributions to improve the ClypMe landing page! To contribute:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push to the branch: `git push origin feature/your-feature-name`.
5. Open a Pull Request.

## 📄 License

This project is licensed under the [MIT License](LICENSE).
