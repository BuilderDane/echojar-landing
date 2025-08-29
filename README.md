# EchoJar Diary – Landing Page

> *Let your voice flow. Let your happiness be kept.*  
> *让声音流淌，让幸福留存。*

A beautiful, accessible landing page for EchoJar Diary - a voice-first journaling app that makes recording life's moments as natural as breathing.

---

## 🌟 Project Overview

**EchoJar Diary** is a gentle and intelligent voice-first diary application that transforms the way people journal. This repository contains the official landing page that serves both marketing and App Store compliance purposes.

### Key Features
- 🎙️ **Voice-First Design**: AI-powered transcription and text polishing
- 💝 **Jar of Happiness**: Automatic detection of joyful moments
- ♿ **Accessibility-First**: VoiceOver, high contrast, and inclusive design
- 🌐 **Internationalization**: English and Chinese (中文) support
- 📱 **App Store Compliance**: Privacy Policy, Terms of Service, Support pages

---

## 🛠 Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Package Manager**: pnpm
- **Deployment**: AWS Amplify + CloudFront
- **Domain**: [echojardiary.com](https://echojardiary.com)

---

## 📁 Project Structure

```
echojar-landing/
├── app/
│   ├── [locale]/          # Localized pages (en, zh)
│   │   ├── page.tsx       # Home page
│   │   ├── privacy/       # Privacy Policy
│   │   ├── terms/         # Terms of Service
│   │   └── support/       # Support page with contact form
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Root redirect
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── hero-section.tsx
│   ├── features-section.tsx
│   ├── accessibility-section.tsx
│   ├── cta-section.tsx
│   └── footer.tsx
├── lib/
│   ├── utils.ts          # Utility functions
│   └── i18n.ts           # Internationalization
├── public/               # Static assets
├── CLAUDE.md            # Claude Code guidance
└── README.md            # This file
```

---

## 🚀 Local Development

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Setup Instructions

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd echojar-landing
   pnpm install
   ```

2. **Start development server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the site.

3. **Build for production**
   ```bash
   pnpm build
   pnpm start
   ```

### Available Scripts
- `pnpm dev` - Start development server
- `pnpm build` - Create production build
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

---

## 🌍 Internationalization

The site supports both English and Chinese:
- **English**: `/en` (default)
- **Chinese**: `/zh`

Translations are managed in `lib/i18n.ts`. The root path `/` automatically redirects to `/en`.

---

## 🚀 AWS Amplify Deployment

### Initial Setup

1. **Connect to AWS Amplify**
   - Link your GitHub repository to AWS Amplify
   - Choose the `main` branch for auto-deployment

2. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install -g pnpm
           - pnpm install
       build:
         commands:
           - pnpm build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
         - .next/cache/**/*
   ```

3. **Environment Variables**
   No environment variables are required for basic functionality.

### Domain Configuration

1. **Custom Domain Setup**
   - Add `echojardiary.com` as a custom domain in AWS Amplify
   - Configure DNS records as provided by Amplify
   - Enable HTTPS (automatically handled by Amplify)

2. **Subdomain Redirects**
   - Set up `www.echojardiary.com` → `echojardiary.com` redirect

### Auto-Deployment

- Pushing to `main` branch triggers automatic deployment
- Build time: ~2-3 minutes
- Global CDN distribution via CloudFront

---

## 🛡 App Store Compliance

The following pages are required for App Store approval and are publicly accessible:

### Privacy Policy (`/[locale]/privacy`)
- Data collection practices
- User rights and data control
- Security measures
- Contact information

### Terms of Service (`/[locale]/terms`)
- Service description
- User responsibilities
- Intellectual property
- Limitation of liability

### Support Page (`/[locale]/support`)
- Contact form for user inquiries
- FAQ section
- Direct email: `support@echojardiary.com`
- Response time: Within 24 hours

---

## 🎨 Design Principles

### Visual Design
- **Gentle and Elegant**: Soft gradients, rounded corners, generous whitespace
- **Color Palette**: Pink/purple gradients with accessible contrast ratios
- **Typography**: Clean, readable fonts with proper hierarchy
- **Responsive**: Mobile-first design with seamless desktop experience

### Accessibility
- **WCAG 2.1 AA Compliant**: Proper contrast ratios and semantic HTML
- **Screen Reader Friendly**: ARIA labels and structured content
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Clear focus indicators and logical tab order

---

## 🔧 Development Notes

### Code Quality
- TypeScript for type safety
- ESLint for code consistency
- Tailwind CSS for utility-first styling
- shadcn/ui for accessible components

### Performance
- Next.js App Router for optimal loading
- Image optimization with Next.js Image component
- CSS-in-JS with Tailwind for minimal bundle size
- Static site generation where possible

### SEO Optimization
- Proper meta tags and Open Graph data
- Structured data for search engines
- Sitemap generation
- Semantic HTML structure

---

## 📞 Contact & Support

**Development Team**: [Your team email]  
**User Support**: support@echojardiary.com  
**Website**: [echojardiary.com](https://echojardiary.com)

---

## 📄 License

This project is proprietary to EchoJar Diary. All rights reserved.

---

*Built with ❤️ for accessibility and inclusivity*