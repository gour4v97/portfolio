# Portfolio — Gaurav Manjhi (gour4v97)

A single-file static portfolio: `index.html` is the whole site — markup, CSS and JavaScript in one file, with Google Fonts, GSAP and Lenis loaded from CDNs.

## Edit

- **Projects** live in the `WORK` array near the end of the `<script>` in `index.html`. Each entry has `id`, `name`, `kind`, `what`, `year`, `tone` (1–6, the cursor colours), `wide`, `img` (a base64 cover, or `""` for a colour stand-in), `repo`, `tags` and `highlights` (shown in the project modal).
- **Filters** are the `FILTERS` array next to it — a new `kind` needs an entry there to appear as a filter.
- **Quotes** are the `QUOTES` array; **hero numbers** are the `<ul class="stats">` markup.

## Deploy

Vercel auto-deploys `main` to https://portfolio-public-inky.vercel.app. No build step — the file is served as-is.
