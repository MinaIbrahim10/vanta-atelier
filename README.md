# VANTA — Custom Bicycle Atelier · Berlin

A fictional premium landing page created as a prompt-engineering/frontend training project.

## Stack
- React
- TypeScript
- Vite
- react-helmet-async
- Lucide icons
- Custom CSS

## Required assignment sections
1. Navbar
2. Hero
3. About Us
4. Features
5. Our Location
6. Contact Us (social/action cards only, no form)
7. Last Welcoming Section
8. Footer

## Run locally
```bash
npm install
npm run dev
```

## Production check
```bash
npm run build
npm run preview
```

## GitHub Pages
A Pages workflow is included at `.github/workflows/deploy-pages.yml`.

After pushing to `main`:
1. Open repository Settings → Pages.
2. Set Source to **GitHub Actions**.
3. Push/trigger the workflow.
4. For a custom domain, set it in GitHub Pages settings and configure your DNS records with your domain provider.

## Prompt-engineering story for presentation
The project is intentionally organized as an agentic workflow:
- Senior Frontend Developer implements.
- E2E Tester validates the actual rendered site and viewport matrix.
- Judge acts as the quality gate and rejects unverified work.
- CLAUDE.md stores persistent project truth.
- journals/ preserves session progress.
- `/start-session` and `/end-session` make long Claude Code workflows resumable.

## Important
VANTA, its address, phone number and social handles are fictional demo data.
