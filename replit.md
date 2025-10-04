# CodeZen - Elite Code Optimization Platform

## Overview
CodeZen is a Gen Z-friendly SaaS platform that provides intelligent code error correction and optimization with detailed reasoning. The application features a stunning dark-mode-first design with cyan (#00ffd5) and pastel purple (#b28cff) accents.

## Project Architecture

### Data Model (shared/schema.ts)
- **users**: User accounts with plan tiers (free, premium, pro) and daily usage tracking
- **codeSubmissions**: History of all code analyses with input, corrected output, and reasoning
- **Plan Limits**:
  - Free: 2 requests/day, 300 words max
  - Premium: 40 requests/day, 800 words max
  - Pro: 80 requests/day, 1500 words max

### Frontend Pages
1. **Landing Page** (`/`): Hero section with animated features and pricing comparison
2. **Dashboard** (`/dashboard`): Main code input/output interface with real-time analysis
3. **Account** (`/account`): User plan management and usage statistics

### Key Features Implemented
- Dark/light theme toggle with persistent storage
- Syntax highlighting for JS, Python, Java, C#, PHP, Ruby
- Copy-to-clipboard functionality
- Usage progress tracking with visual indicators
- Code submission history with timestamp
- Responsive design for all screen sizes
- Smooth Framer Motion animations throughout
- Beautiful loading, empty, and error states

### Design System
- Primary color: Cyan (#00ffd5 / hsl(180 100% 50%))
- Secondary color: Pastel Purple (#b28cff / hsl(270 60% 70%))
- Dark background: #1e1e2f (hsl(248 18% 12%))
- Cards: Slightly elevated backgrounds with subtle borders
- Components: Shadcn UI with custom color tokens
- Typography: Inter, DM Sans for UI; JetBrains Mono for code
- Animations: Framer Motion for page transitions and micro-interactions

## Recent Changes (Current Session)
- Created complete database schema with users and code submissions
- Configured design tokens in index.css with CodeZen brand colors
- Built all frontend pages (Landing, Dashboard, Account)
- Implemented ThemeProvider for dark/light mode switching
- Created CodeHighlighter component for syntax display
- Added responsive Navbar with theme toggle
- Configured routing with wouter

## Backend Requirements (Pending)
- POST `/api/fix`: Analyze and correct code using OpenAI GPT-5
- GET `/api/user`: Return user plan info and usage stats
- GET `/api/history`: Return user's code submission history
- POST `/api/upgrade`: Placeholder for Stripe checkout integration
- Database migrations with Drizzle ORM
- Plan enforcement and daily usage reset logic

## User Preferences
- Professional, production-ready code quality
- Gen Z-friendly visual design
- No mock data - all features must be functional
- Dark mode as default theme
- Smooth animations and interactions
