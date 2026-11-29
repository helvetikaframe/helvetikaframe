# Helvetika Frame

Static website for **Helvetika Frame** (`helvetikaframe.ch`) — an independent documentary and visual storytelling studio based in Switzerland.

Built with Astro (SSG), Tailwind CSS v4, TypeScript, and Markdown content collections. Typography uses the system Helvetica stack (`Helvetica Neue`, Helvetica, Arial) — aligned with the brand name and free of third-party font requests. English and German at launch; French and Spanish can be added via Markdown without structural changes.

## Quick start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Content

- **Productions:** `src/content/productions/{en,de}/*.md`
- **Services:** `src/content/services/{en,de}/*.md`
- **UI strings:** `src/i18n/ui.ts`

Collection schemas live in `src/content.config.ts` (Astro 7 Content Layer).

## Legal placeholders

Replace `[PLACEHOLDER: …]` markers in Impressum and Privacy before public launch.
