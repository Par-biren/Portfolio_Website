# Design Guidelines: Advanced Developer Portfolio

## Design Approach
**Selected Approach:** Reference-Based with Modern Portfolio Aesthetics
**Key References:** Linear (typography & motion), Vercel (minimalism & contrast), Awwwards portfolio winners (visual impact)
**Core Principle:** Bold typography, generous whitespace, and purposeful micro-interactions that showcase technical sophistication without overwhelming content.

## Color Palette

### Light Mode
- **Background:** 0 0% 98%
- **Surface:** 0 0% 100%
- **Text Primary:** 220 15% 15%
- **Text Secondary:** 220 10% 45%
- **Accent Primary:** 220 85% 55% (vibrant blue for CTAs, links)
- **Accent Hover:** 220 85% 48%
- **Border:** 220 13% 88%

### Dark Mode
- **Background:** 220 18% 8%
- **Surface:** 220 16% 12%
- **Text Primary:** 0 0% 95%
- **Text Secondary:** 220 8% 65%
- **Accent Primary:** 210 100% 65% (brighter for dark backgrounds)
- **Accent Hover:** 210 100% 72%
- **Border:** 220 13% 20%

## Typography
**Font Families:**
- **Display/Headings:** Inter (700, 800 weights) - crisp, modern, technical
- **Body:** Inter (400, 500, 600 weights)
- **Code/Technical:** JetBrains Mono (for skill badges, tech stack)

**Hierarchy:**
- Hero Title: 4xl-6xl (responsive), font-weight 800, tight line-height
- Section Headings: 3xl-4xl, font-weight 700
- Subsections: xl-2xl, font-weight 600
- Body: base-lg, font-weight 400-500
- Captions/Meta: sm-base, font-weight 500

## Layout System
**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6 to p-8
- Section spacing: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Grid gaps: gap-6 to gap-8
- Card padding: p-6 to p-8

**Container Strategy:**
- Max-width: 1280px for content sections
- Full-bleed for hero and select sections
- Asymmetric padding for visual interest: px-6 md:px-12 lg:px-20

## Page-Specific Design

### Hero Section
- **Layout:** Asymmetric split - 60/40 text/visual
- **Background:** Gradient mesh (220 85% 55% to 250 75% 60%) with subtle grain texture
- **Profile Image:** Large, bordered with glow effect (shadow-2xl with accent color), positioned right
- **CTAs:** Primary solid button + outline button with blur backdrop
- **Height:** 85vh minimum
- **Skill Badges:** Floating pills below CTA, subtle hover lift

### About Page
- **Timeline:** Vertical line with connected cards, staggered left/right
- **Progress Bars:** Thick (h-3), rounded-full, animated fill on scroll-in
- **Achievement Cards:** Grid layout (2-3 cols), with icon, number, label - subtle card hover lift
- **Content Width:** max-w-4xl for readability

### Projects Grid
- **Layout:** Masonry-style grid (2-3 columns based on viewport)
- **Cards:** Image-first with overlay on hover revealing tech stack
- **Filter Tabs:** Pill-style with active state indicator (border-b-2)
- **Modal:** Full-screen overlay with image carousel, description, live preview embed option

### Services Cards
- **Layout:** 3-column grid (stacks on mobile)
- **Icon Treatment:** Large (w-12 h-12), accent color, with circular bg
- **Hover:** Lift + subtle shadow increase + accent border glow

### Contact Page
- **Split Layout:** Form (60%) + Info/Map (40%)
- **Form Style:** Floating labels, thick borders (border-2), focus glow
- **Success Animation:** Checkmark with scale + fade, then message slide-up

### Blog (if included)
- **Card Layout:** Horizontal on desktop, vertical on mobile
- **Featured Image:** Left 40%, content right 60%
- **Tag Pills:** Small, muted background, hover accent
- **Read More:** Underline animation left-to-right

## Component Library

### Navigation
- Sticky header with blur backdrop (backdrop-blur-lg)
- Active link: thick bottom border (border-b-2) in accent color
- Mobile: slide-in drawer from right with overlay

### Buttons
- **Primary:** Solid bg, rounded-lg, px-6 py-3, font-medium
- **Outline:** border-2, transparent bg with blur when on images
- **Hover:** All buttons scale(1.02) + brightness adjustment

### Cards
- **Default:** bg-surface, rounded-xl, shadow-md, p-6
- **Hover:** shadow-xl, translate-y-[-4px], transition 300ms
- **Border:** Optional subtle border for definition

### Footer
- Dark section regardless of theme
- 4-column layout (desktop) → accordion/stack (mobile)
- Social icons: rounded-full, bg hover with accent color

## Animations
**Use Sparingly:**
- Page transitions: Fade + slide 200ms
- Scroll reveals: fade-up on elements as they enter viewport
- Card hovers: lift + shadow (no complex transforms)
- Button interactions: subtle scale only
- Skill bars: animate width on mount
- **Avoid:** Parallax, continuous animations, distracting motion

## Images
**Hero Section:** Yes - large profile image or professional workspace photo
**Project Cards:** Screenshot/mockup for each project (16:9 ratio preferred)
**About Page:** Optional team/workspace photo
**Services:** Icon-based, no photos needed
**Blog:** Featured image per post

**Image Treatment:**
- Rounded corners (rounded-xl to rounded-2xl)
- Subtle shadow for depth
- Lazy loading throughout
- Aspect ratio containers to prevent layout shift

## Accessibility & Quality
- Focus states: thick accent ring (ring-2 ring-accent)
- Color contrast: WCAG AA minimum
- Dark mode: consistent across all inputs, cards, modals
- Keyboard navigation: full support with visible focus
- Semantic HTML: proper heading hierarchy

**Final Note:** This is a technical portfolio - design should feel cutting-edge but not gimmicky. Every animation should have purpose. White space is a feature, not a bug. Let the projects be the hero.