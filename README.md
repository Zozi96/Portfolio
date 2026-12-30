# 💼 Professional Portfolio - Zozimo Fernández

A modern, responsive portfolio website built for showcasing expertise in full-stack development, data engineering, and cloud architecture.

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.18-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

---

## 🌟 Features

- **🎨 Modern Design System**: Petrol palette with dark (default) and light themes, defined as CSS variables in `src/index.css`
- **🌍 Internationalization**: Built-in multi-language support (English/Spanish) with context-based translation system
- **🌓 Theme Switching**: Seamless dark/light mode toggle with persistent user preferences
- **⚡ Performance Optimized**: Built with Vite for lightning-fast development and optimized production builds
- **📱 Fully Responsive**: Mobile-first design that works beautifully on all devices
- **🕸️ Call Graph Hero**: A dot portrait that dissolves into the real call graph of [Spoor](https://getspoor.dev/), with function search (`src/components/graph`)
- **🧭 Career Graph**: Roles and tools connected by lines, built from `src/data/content.ts` and `src/data/career.ts`
- **♿ Accessible**: WCAG compliant with proper semantic HTML and ARIA attributes
- **🎯 SEO Ready**: Optimized meta tags and semantic structure

---

## 🛠️ Tech Stack

### Core Technologies
- **React 19.2** - Latest React with improved performance and features
- **TypeScript 5.9** - Type-safe development with latest TypeScript features
- **Vite 7** - Next-generation frontend tooling for fast development

### Styling & UI
- **TailwindCSS 4** - Utility-first CSS framework with custom design system
- **Lucide React** - Beautiful, consistent icon set
- **clsx + tailwind-merge** - Efficient className management

### Code Quality
- **ESLint 9** - Modern linting with flat config
- **TypeScript ESLint** - Type-aware linting rules
- **React Hooks ESLint** - Enforce hooks best practices

---

## 📁 Project Structure

```
Portfolio/
├── public/
│   ├── favicon.svg          # Site icon; the .ico and .png files are exports of it
│   └── CNAME                # Custom domain for GitHub Pages
├── src/
│   ├── assets/              # Static assets (images, fonts)
│   ├── components/
│   │   ├── layout/          # Layout components (Navbar, Footer)
│   │   └── ui/              # Reusable UI components (Button, Card, Badge)
│   ├── context/             # React Context providers (Theme, Language)
│   ├── data/
│   │   └── content.ts       # Internationalized content data
│   ├── sections/            # Main page sections (Hero, Projects, Experience)
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies and scripts
```

---

## 🕸️ Regenerating the graph and the portrait

Both are plain JSON files in `src/data`, so the site never reads Spoor or the photo at runtime.

```bash
# Call graph, from a local checkout of Spoor
node scripts/generate-graph.mjs ../spoor

# Portrait, from a photo against a plain grey wall (macOS `sips` crops it square and converts it to BMP)
sips -s format bmp -c 1086 1086 --cropOffset 165 0 photo.png --out photo.bmp
node scripts/generate-portrait.mjs photo.bmp
```

After regenerating the graph, update the numbers quoted in `hero.codeCaption` (`src/data/content.ts`); a test fails until they match.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher (or yarn/pnpm)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Zozi96/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (TypeScript compilation + Vite build) |
| `npm run lint` | Run ESLint to check code quality |
| `npm run preview` | Preview production build locally |

### Environment Configuration

This project uses environment variables for configuration. Set up your environment:

1. **Copy the example environment file:**
   ```bash
   cp .env.example .env.development
   ```

2. **Update the values in `.env.development`:**
   ```env
   VITE_ENABLE_DEBUG_MODE=true
   ```

3. **For production, create `.env.production`:**
   ```env
   VITE_ENABLE_ANALYTICS=true
   VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
   ```

**⚠️ Security Note:** every `VITE_` variable is compiled into the public bundle, so never put secrets in them.

The contact form has no backend: it opens a prefilled draft in Gmail or the visitor's mail app (`src/lib/contactEmail.ts`).

---

## 🎨 Customization

### Theme Configuration

Every color is a CSS variable in `src/index.css`. Dark is the default. The light theme only changes the middle of the page: anything with the `.night` class (header, hero, contact, footer) keeps the petrol surface.

- `--bg`, `--surface`, `--line`: surfaces and borders
- `--ink`, `--ink-2`: headings and text
- `--h0` to `--h5`: the six hues of the graphs; `data-hue` picks one
- Canvas colors live in `src/components/graph/palette.ts`

Theme switching is handled via React Context in `src/context/ThemeContext.tsx`.

### Content Management

All portfolio content is centralized in `src/data/content.ts`:

```typescript
export const content = {
  en: { /* English content */ },
  es: { /* Spanish content */ }
};
```

Update this file to customize:
- Personal information
- Project descriptions
- Skills and experience
- Navigation labels

### Adding a New Section

1. Create a new component in `src/sections/`
2. Import and add to `App.tsx`
3. Add corresponding content to `src/data/content.ts`
4. Update navigation in both language versions

---

## 🌐 Internationalization

The portfolio supports multiple languages through a custom Context system:

- **Default Language**: English (EN)
- **Available Languages**: English, Spanish
- **Language Switching**: Automatic UI updates without page reload
- **Storage**: User preference persisted in localStorage

To add a new language:
1. Add translations to `src/data/content.ts`
2. Update `LanguageContext.tsx` to include the new language
3. Add language toggle in the Navbar component

---

## 📦 Build & Deployment

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory with:
- Minified JavaScript and CSS
- Code splitting for optimal loading
- Asset optimization and compression

### Deployment Options

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

#### GitHub Pages
```bash
# Build the project
npm run build

# Deploy dist folder to gh-pages branch
npx gh-pages -d dist
```

#### Docker
```bash
# Build the Docker image
docker build -t portfolio:latest .

# Run the container
docker run -d -p 80:80 portfolio:latest

# Or with custom port
docker run -d -p 8080:80 portfolio:latest
```

The Docker setup uses a multi-stage build with:
- **Builder stage**: Node.js 20 on Debian Bookworm Slim for building the application
- **Production stage**: Node.js 20 on Debian Bookworm Slim with serve for serving static files
- Optimized for production with SPA routing support

### Environment Variables

Create a `.env` file in the root directory if you need environment-specific configurations:

```env
VITE_APP_TITLE=Your Portfolio Title
VITE_GITHUB_USERNAME=YourUsername
```

---

## 🎯 Design System

Everything is a graph: the hero, the client systems and the career section share the same dots and lines.

- **Hero stage** (`src/sections/SpoorStage.tsx`): one canvas shows the portrait, Spoor's call graph as a cloud, and the same functions sorted by module on scroll
- **Function search** (`src/components/graph/model.ts`): a small trigram index, tested against a full scan
- **Client systems** (`src/data/systems.ts`): one drawing per entry in `projects.items`
- **Career graph** (`src/data/career.ts`): connects roles to tools; tools outside every role are listed apart
- **Typography**: Red Hat Display for headings, Red Hat Text for everything else, both self-hosted
- **Styles**: tokens in `src/index.css`, components in `src/styles/site.css`

---

## 🤝 Contributing

While this is a personal portfolio, suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 📧 Contact

**Zozimo Fernández** - Senior Software Engineer

- GitHub: [@Zozi96](https://github.com/Zozi96)
- Portfolio: [Live Demo](#) <!-- Add your deployed URL here -->

---

## 🙏 Acknowledgments

- Design inspiration from modern portfolio best practices
- Icon set by [Lucide](https://lucide.dev/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)
- Styled with [TailwindCSS](https://tailwindcss.com/)

---

<p align="center">Made with ❤️ and React</p>
