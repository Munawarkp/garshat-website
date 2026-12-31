# Garshat Atar for Bottles — Website Draft (NOT Published)

Astro (SSG) draft for Garshat Atar for Bottles / غرشة عطر لزجاج.
**Your Brand. Our Bottles. ⭐ / علامتك… زجاجاتنا**

> ⚠️ Draft only. GitHub Pages is **not** published. Do not publish without Garshat's permission.

## What is inside
- Minimal bilingual (English + Arabic) visual homepage: Garzumi character with CSS animation, bottle sizes 30/50/80/100/200ml, caps (wood, thaj, premium), combos, colour switching, WhatsApp quote buttons, social catalogue links (Instagram, Facebook, Threads, TikTok, Snapchat).
- Blog with full bilingual articles in `src/pages/blog/` for SEO.
- Theme: Emerald `#0B4F3A`, Ivory `#F7F3EA`, Gold `#D4AF37`, Deep Green-Black `#10201A`.
- Images are inlined as data URIs in `src/assets.ts` (logo + Garzumi) so the draft can be stored as text files. No video file is used; Garzumi animates with CSS.

## Edit
```bash
npm install
npm run dev     # local preview
npm run build   # static build in dist/
```
- Homepage text/design: `src/pages/index.astro`
- Header/footer/social links: `src/layouts/Base.astro`
- Add a blog article: copy a file in `src/pages/blog/`, change title/description/text, add a card in `src/pages/blog/index.astro` and on the homepage.
- Real shop/product photos: add later only with Garshat's permission, replacing Garzumi catalogue visuals.

## SEO
Static HTML (Google reads it instantly), English + Arabic titles/descriptions/keywords, sitemap via `@astrojs/sitemap`.
