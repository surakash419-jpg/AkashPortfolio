# NexDev Portfolio — React App

A futuristic dark-themed web development portfolio built with React.

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The optimised build will be in the `build/` folder, ready to deploy on any static host (Vercel, Netlify, GitHub Pages, etc.).

---

## 📁 Project Structure

```
nexdev/
├── public/
│   └── index.html
└── src/
    ├── components/
    │   ├── Navbar.jsx / .css
    │   ├── Hero.jsx   / .css
    │   ├── Stats.jsx  / .css
    │   ├── About.jsx  / .css
    │   ├── Services.jsx / .css
    │   ├── Contact.jsx  / .css
    │   ├── Footer.jsx   / .css
    │   ├── Toast.jsx    / .css
    │   └── ScrollTop.jsx / .css
    ├── hooks/
    │   └── useFadeIn.js
    ├── styles/
    │   └── global.css
    ├── App.jsx
    └── index.js
```

## ✨ Features
- Futuristic dark theme with glassmorphism cards
- Animated ambient background blobs & grid overlay
- Fixed navbar with scroll-based active link highlighting
- Mobile-responsive with hamburger drawer
- Scroll-triggered fade-in animations (IntersectionObserver)
- 3D tilt effect on service cards
- Functional contact form with validation & success toast
- Scroll-to-top button
- Google Fonts: Syne + DM Sans
