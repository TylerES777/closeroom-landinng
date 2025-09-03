# CloseRoom Landing

A minimal, professional landing page (Next.js 14 + TypeScript + Tailwind) with:
- 3D hero (React Three Fiber)
- Visual timeline (no photos)
- Waitlist form (Formspree)

## Quick Start (no coding knowledge)

1. **Download the ZIP** from the link you got.
2. **Create a GitHub repo** (name it `closeroom-landing`).
3. Upload the folder contents to GitHub (drag & drop in the web UI).
4. Go to **Vercel → New Project → Import from GitHub**.
5. In Vercel **Environment Variables**, add:
   - `NEXT_PUBLIC_FORMSPREE_ID` = your Formspree form id (e.g. `abcdxyz`).
6. Deploy. You’ll get a live URL.

### Local (optional)

```bash
npm i
cp .env.example .env.local  # add your Formspree id
npm run dev
```

## Why `/components/ui`?

This matches the common shadcn/ui pattern. It keeps reusable UI elements in one place and makes it easy to adopt shadcn later:

```bash
npx shadcn@latest init
npx shadcn add button input form
```

## Tech
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Three.js + @react-three/fiber + drei
- lucide-react (icons)
