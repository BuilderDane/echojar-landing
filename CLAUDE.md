# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

EchoJar Diary Landing Page - A marketing and compliance website for a voice-first diary app. This Next.js application serves as both brand promotion and App Store compliance requirements (Privacy Policy, Terms of Service, Support pages).

## Technology Stack

- **Framework**: Next.js with App Router
- **Styling**: Tailwind CSS + shadcn/ui components
- **Package Manager**: pnpm
- **Deployment**: AWS Amplify + CloudFront
- **Domain**: echojardiary.com

## Common Commands

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start
```

## Project Structure

```
app/
  en/                # English pages
  zh/                # Chinese pages (中文)
  privacy/           # Privacy Policy (required for App Store)
  terms/             # Terms of Service (required for App Store)
  support/           # Support page with contact form (required for App Store)
components/          # Reusable UI components
public/              # Static assets (screenshots, icons)
```

## Key Requirements

### App Store Compliance
- Privacy Policy must be publicly accessible
- Terms of Service must be publicly accessible  
- Support page must provide contact method (support@echojardiary.com)

### Internationalization
- Support both English and Chinese (zh/cn)
- Maintain consistent branding across languages

### Content Focus
- Voice-first diary app with AI transcription
- "Jar of Happiness" feature for capturing positive moments
- Accessibility features (VoiceOver, high contrast, large buttons)
- Target users: visually impaired, ADHD, elderly, typing difficulties

### Design Principles
- Gentle and elegant visual design
- Emphasize emotional value and inclusivity
- Professional presentation for app store approval

## Deployment

- Connect repository to AWS Amplify
- Configure echojardiary.com domain with HTTPS
- Enable automatic deployment on main branch push
- Ensure all compliance pages are publicly accessible