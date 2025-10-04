# CodeZen Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern Gen Z SaaS platforms like Linear (clean interface), Notion (intuitive organization), and Vercel (dark-mode-first design). The aesthetic prioritizes smoothness, professionalism, and visual appeal targeted at Gen Z developers.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: #1e1e2f (deep navy-purple)
- Primary Accent: #00ffd5 (cyan) - for CTAs, active states, highlights
- Secondary Accent: #b28cff (pastel purple) - for subtle emphasis, hover states
- Text Primary: #ffffff
- Text Secondary: #a0a0b0
- Surface/Cards: #28283d (slightly lighter than background)
- Borders: #3a3a4f

**Light Mode (Secondary)**
- Background: #ffffff
- Surface/Cards: #f8f9fa
- Text Primary: #1e1e2f
- Accent colors remain cyan and pastel purple with adjusted opacity for readability

### B. Typography

**Font Family**: Inter or DM Sans (modern, clean sans-serif via Google Fonts)

**Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headings: text-3xl md:text-4xl, font-semibold
- Subheadings: text-lg md:text-xl, font-medium
- Body: text-base, font-normal
- Small/Meta: text-sm, font-normal
- Code: JetBrains Mono or Fira Code (monospace for code display)

### C. Layout System

**Spacing Units**: Primarily use tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-24
- Button padding: px-6 py-3 to px-8 py-4
- Card gaps: gap-6 to gap-8

**Container Strategy**:
- Max-width containers: max-w-7xl for full sections
- Content areas: max-w-4xl for text-heavy sections
- Dashboard panels: 50/50 split on desktop (grid-cols-1 lg:grid-cols-2)

### D. Component Library

**Buttons**:
- Primary CTA: Cyan background (#00ffd5), dark text, rounded-lg (8px), bold font
- Secondary: Outline with cyan border, cyan text on transparent/dark background with blur backdrop
- Hover: Smooth scale transform (scale-105), slight glow effect
- Sizes: Medium (px-6 py-3) and Large (px-8 py-4)

**Cards**:
- Background: #28283d with subtle border (#3a3a4f)
- Border radius: rounded-xl (12px)
- Padding: p-6 to p-8
- Hover: Subtle lift (translate-y-1), border glow with pastel purple

**Input Fields**:
- Code textarea: Dark background (#1e1e2f), cyan border on focus
- Syntax highlighting: Use Prism.js or similar for JS/Python/Java/C#/PHP/Ruby
- Rounded corners: rounded-lg
- Padding: p-4

**Progress Bars**:
- Track: Gray background (#3a3a4f)
- Fill: Cyan to pastel purple gradient
- Height: h-2
- Rounded: rounded-full

**Feature Cards** (Landing Page):
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Icon at top (cyan colored)
- Title below icon
- Short description text
- Hover: Background shift to slightly lighter, border glow, subtle scale

**Plan Comparison Cards**:
- Three columns on desktop: grid-cols-1 md:grid-cols-3
- Highlighted "Popular" card with cyan border glow
- Features list with checkmark icons (cyan)
- Price prominent at top
- CTA button at bottom

**Dashboard Layout**:
- Left Panel: Code input textarea with file type selector dropdown
- Right Panel: Split into "Corrected Code" (top) and "Reasoning" (bottom) sections
- Copy button: Absolute positioned top-right of code blocks, cyan on hover
- Loader: Animated spinner or pulsing dots in cyan while GPT processes

**Account/Settings Page**:
- Card-based layout
- Plan badge with tier color (Free: gray, Premium: purple, Pro: cyan)
- Usage stats with circular progress or linear bar
- Toggle switch for dark/light mode (cyan when active)
- Logout button (subtle, outline style)

### E. Animations (Framer Motion)

**Page Transitions**: Fade-in with subtle slide-up on mount
**Feature Cards**: Stagger children animation (delay between each card appearance)
**Hover States**: Scale (1.02-1.05), smooth spring transition
**Loaders**: Rotating spinner or bouncing dots in cyan
**History Entries**: Fade-in as each item loads
**Micro-interactions**: 
- Button press: Slight scale-down then spring back
- Copy success: Brief checkmark animation
- Error states: Shake animation

**Animation Duration**: Keep under 300ms for responsiveness, use spring physics for natural feel

## Page-Specific Guidelines

### Landing Page
- **Hero Section**: Full viewport height (min-h-screen), centered content
  - Headline in large bold text with gradient from cyan to pastel purple
  - Subheading in lighter gray
  - Two CTA buttons side-by-side: "Start Free Trial" (primary cyan) and "View Plans" (outline)
  - Subtle animated background gradient or geometric patterns
  
- **Features Section**: 3-column grid showcasing key features (code correction, optimization, reasoning explanations) with icons and descriptions

- **Pricing Section**: 3-column plan comparison with Free, Premium, Pro clearly differentiated, Premium highlighted as "Most Popular"

### Dashboard
- **Header**: CodeZen logo left, plan badge and usage counter center-right, account icon far right
- **Main Area**: Two-panel split (50/50) with minimal gap
- **Input Panel**: Dropdown for language selection, large textarea, "Analyze Code" button at bottom
- **Output Panel**: Tabbed or stacked display of "Corrected Code" and "Reasoning", syntax-highlighted, copy buttons
- **History Sidebar** (optional collapsible): List of past submissions with timestamps

### Account/Settings
- **Layout**: Centered card max-w-2xl
- **Sections**: Current Plan, Daily Usage (with visual progress), Appearance (dark/light toggle), Sign Out

## Responsive Behavior
- **Mobile (< 768px)**: Stack all columns to single column, reduce font sizes by 1 step, smaller padding (p-4 instead of p-8)
- **Tablet (768px - 1024px)**: 2-column grids where appropriate, medium padding
- **Desktop (> 1024px)**: Full 3-column layouts, maximum spacing and sizing

## Brand Voice
- **Tone**: Confident, elite, professional but approachable
- **Copy Style**: Short, punchy headlines. Clear, benefit-focused descriptions
- **No AI mentions**: Brand as "CodeZen's proprietary optimization engine" - never mention GPT or external AI

## Images
**Hero Section**: Use an abstract code-themed illustration or dark gradient background with floating code snippets/terminal windows for visual interest. Should feel premium and tech-forward, not stock photo generic.