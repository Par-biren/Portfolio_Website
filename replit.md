# Portfolio Website

A modern, fully responsive Next.js-style portfolio website built with React, TypeScript, and Tailwind CSS.

## Project Overview
This is a professional portfolio website showcasing projects, skills, services, and contact information. The site features smooth animations, dark mode support, and a clean, modern design.

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, Framer Motion
- **Routing:** Wouter
- **Forms:** React Hook Form + Zod validation
- **State Management:** TanStack Query
- **UI Components:** shadcn/ui with Radix UI primitives

## Features
- ✅ Fully responsive design (breakpoints: 1599px, 1366px, 1199px, 1024px, 767px, 479px)
- ✅ Dark/Light mode toggle with persistence
- ✅ Smooth page animations with Framer Motion
- ✅ SEO-friendly metadata and structure
- ✅ Contact form with backend API
- ✅ Centralized data management

## Pages
1. **Home** - Hero section with profile, skills, and CTAs
2. **About** - Professional summary, timeline, achievements, skills
3. **Projects** - Filterable project grid with modal details
4. **Services** - Service offerings with descriptions
5. **Contact** - Contact form with validation

## Data Management
Portfolio content is centralized in `shared/data/portfolio.ts` for easy updates:
- Personal information
- Skills and expertise
- Projects and work
- Services offered
- Timeline and achievements

Simply edit this file to update your portfolio content!

## Contact Form
The contact form currently stores submissions in memory. To add email functionality:
1. Set up Resend, SendGrid, or another email service integration
2. Add API credentials as secrets
3. Update `/api/contact` endpoint in `server/routes.ts`

**Note:** User dismissed Resend integration - email functionality needs to be added manually if desired.

## Customization
- **Colors & Theme:** Edit `client/src/index.css` for color variables
- **Typography:** Configured in `tailwind.config.ts` (Inter font family)
- **Content:** Update `shared/data/portfolio.ts`
- **Images:** Replace images in `attached_assets/generated_images/`

## Development
```bash
npm run dev  # Start development server on port 5000
```

## Future Enhancements
- Add blog functionality with MDX support
- Implement real email service (Resend/SendGrid)
- Add analytics tracking
- Create admin dashboard for content management
