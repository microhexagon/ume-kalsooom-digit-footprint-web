# Digital Footprint Awareness Website - Next.js

A modern, interactive website built with Next.js 14, TypeScript, and Tailwind CSS to educate people about digital footprints and online privacy.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Fully Responsive** design
- **Interactive Animations** and effects
- **5 Educational Pages**:
  - Home - Introduction and overview
  - What is it? - Explanation of digital footprint
  - Types - Different categories of digital traces
  - Impact - Effects on real life
  - Protection - Safety tips and best practices

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## 🛠️ Installation

1. **Navigate to the project directory:**
```bash
cd digital-footprint-nextjs
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  'primary-dark': '#0a0e27',
  'secondary-dark': '#141b3d',
  'accent-cyan': '#00f0ff',
  'accent-purple': '#8b3dff',
  'accent-pink': '#ff006e',
}
```

### Fonts
Fonts are loaded in `app/layout.tsx`:
- Orbitron (for headings)
- Outfit (for body text)

### Content
Edit the page components in `components/pages/`:
- `HomePage.tsx`
- `WhatIsPage.tsx`
- `TypesPage.tsx`
- `ImpactPage.tsx`
- `ProtectionPage.tsx`

## 📁 Project Structure

```
digital-footprint-nextjs/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page with routing
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Navigation.tsx      # Navigation bar
│   ├── Card.tsx           # Reusable card component
│   ├── FloatingParticles.tsx
│   └── pages/             # Page components
│       ├── HomePage.tsx
│       ├── WhatIsPage.tsx
│       ├── TypesPage.tsx
│       ├── ImpactPage.tsx
│       └── ProtectionPage.tsx
├── public/                # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## 🎯 Key Components

### Navigation
- Sticky navigation bar
- Active page highlighting
- Mobile responsive menu
- Smooth page transitions

### Card Component
- Reusable card with hover effects
- Icon, title, and content support
- Gradient shine animation

### Pages
Each page is a separate component with:
- Custom layout and design
- Educational content
- Interactive elements
- Responsive design

## 🌟 Features Explained

### Animations
- Floating particles background
- Grid animation
- Card hover effects
- Smooth page transitions
- Icon bounce animations

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Hamburger menu for mobile
- Flexible grid layouts

### Performance
- Next.js App Router for fast navigation
- Optimized fonts with next/font
- Tailwind CSS for minimal bundle size
- TypeScript for better code quality

## 🔧 Troubleshooting

### Port already in use
```bash
# Kill the process using port 3000
npx kill-port 3000
# Then run again
npm run dev
```

### Dependencies issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📧 Support

For questions or issues, please create an issue in the repository.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
