# VANTA Project Memory

## Objective
Build a premium, portfolio-quality landing page for a fictional custom bicycle atelier in Berlin. This is a training project intended to demonstrate prompt-engineered frontend development.

## Scope
- React + TypeScript + Vite
- Static landing page only
- No backend, database, auth, checkout, or forms
- Required sections: Navbar, Hero, About, Features, Location, Contact, Final Welcome, Footer
- SEO handled with react-helmet-async
- Icons: lucide-react

## Design Direction
Industrial Berlin meets editorial luxury. Dark charcoal, warm paper, sand, and a restrained coral accent. Oversized type, asymmetrical editorial layouts, thin rules, photography, subtle motion.

## Key Behaviors
- Floating island navbar
- Hide navbar on deliberate downward scroll; restore on upward scroll/top
- Responsive mobile menu
- Contact cards only; no contact form
- Reduced-motion support

## Quality Rules
- No horizontal overflow from 320px through ultrawide screens
- No emojis in UI
- Semantic sections and meaningful alt text
- Avoid unnecessary dependencies and generic AI gradients/glass effects
- Keep fictional business/contact details clearly treated as demo content

## Deployment
Vite `base: './'` supports GitHub Pages project paths and custom domains. GitHub Pages workflow included.

## Current Status
Initial production-quality implementation complete. Build and responsive/browser QA remain to be verified on the target machine before final judge approval.
