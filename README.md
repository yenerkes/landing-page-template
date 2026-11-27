# Landing Template

High-fidelity, [opendesk.sh](https://opendesk.sh/)-inspired landing page. Next.js (App Router) + Tailwind CSS + Geist. Copy this repo into a new product and change the content file.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize for a new project

All marketing copy, links, plans, and FAQ live in one file:

[`src/content/site.ts`](src/content/site.ts)

Start there:

- `brand` — name, tagline, AI teammate name, GitHub/Discord, email
- `nav` — header links and Product mega-menu
- `hero` — headline, CTAs, install command
- `product` / `ai` / `collab` / `devices` / `open` — section copy
- `pricing` / `faq` / `cta` / `footer`

Hero and section atmosphere photos live in [`public/hero/`](public/hero/). Swap those files (keep the same names, or update the `src` paths in `Hero`, `ProductSection`, `DevicesSection`, and `FinalCta`).

Logo is the four-square mark in [`src/components/icons.tsx`](src/components/icons.tsx) (`LogoMark`).

## Stack

- Next.js 16 App Router
- Tailwind CSS v4
- Geist + Geist Mono via `next/font`
- No CMS, no auth, no analytics

## Layout

The homepage is assembled in [`src/app/page.tsx`](src/app/page.tsx): header, hero + app mock, channel marquee, product grid, AI tabs, collab, devices, open-source/API, pricing, FAQ, final CTA, footer.
