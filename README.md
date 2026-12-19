# statiso-embed

Official zero-dependency HTML & JavaScript embed widget for **[Statiso](https://statiso.io)** — interactive polls, personality tests, and real-time demographic statistics in 9 languages.

## 1. Plain HTML Embed (No Script Required)

Paste this snippet into any blog post, CMS, Notion/Ghost HTML block, or documentation page (replace `favorite-operating-system` with any survey slug from [statiso.io](https://statiso.io)):

```html
<iframe
  src="https://statiso.io/embed/favorite-operating-system"
  width="100%"
  height="480"
  frameborder="0"
  loading="lazy"
  allow="clipboard-write"
  title="Favorite Operating System — Poll"
  style="border:1px solid #e2e8f0;border-radius:12px"
></iframe>
<p style="margin:6px 0 0;font:12px/1.4 system-ui,sans-serif;color:#64748b;text-align:right">
  <a href="https://statiso.io/share/favorite-operating-system" target="_blank" rel="noopener" style="color:#e11d48;text-decoration:none;font-weight:600">
    View live demographic statistics on Statiso →
  </a>
</p>
```

## 2. Declarative JS Loader

```html
<div
  data-statiso-slug="via-is"
  data-statiso-title="VIA Character Strengths Test"
  data-statiso-height="520"
></div>
<script src="https://cdn.jsdelivr.net/gh/statisoapp/statiso-embed@main/statiso-embed.js" defer></script>
```

## Popular Embeddable Instruments

- [VIA Character Strengths (24 Strengths)](https://statiso.io/share/via-is)
- [HEXACO-60 Personality Inventory](https://statiso.io/share/hexaco-60)
- [Big Five Personality Test (IPIP-NEO-60)](https://statiso.io/share/ipip-neo-60)
- [Browse 12,000+ Live Polls & Quizzes](https://statiso.io/polls)

## License

MIT — [Statiso](https://statiso.io)