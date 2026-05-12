# GitHub Card API

> Beautiful SVG developer cards for your GitHub README — powered by Next.js edge functions.

## ✨ Preview

![Anime Theme](https://your-vercel-app.vercel.app/api/card?theme=anime&name=Hala&role=Frontend%20Developer&tags=React,TypeScript,Next.js,Open%20Source)

## 🚀 Deploy in 2 Minutes

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourname/github-card-api)

1. Click **Deploy with Vercel** above (or fork → import to Vercel)
2. No environment variables needed
3. Your card API will be live at `https://your-app.vercel.app/api/card`

---

## 🎨 Usage

Add this to your `README.md`:

```markdown
![My Card](https://your-vercel-app.vercel.app/api/card?theme=anime&name=Hala&role=Frontend%20Developer&tags=React,TypeScript,Next.js,Open%20Source)
```

### With social links:

```markdown
![My Card](https://your-vercel-app.vercel.app/api/card?theme=anime&name=Hala&initials=HA&role=Frontend%20Developer&tags=React,TypeScript,Next.js&github=https://github.com/hala&twitter=https://twitter.com/hala)
```

---

## 📋 API Parameters

| Parameter  | Description                          | Default                  |
|------------|--------------------------------------|--------------------------|
| `theme`    | `anime` \| `cyber` \| `neon` \| `kawaii` | `anime`              |
| `name`     | Your display name                    | `Your Name`              |
| `initials` | 1–2 letter monogram in the ring      | Auto-derived from name   |
| `role`     | Your title or role                   | `Open Source Contributor`|
| `tags`     | Comma-separated skill tags (max 5)   | `React,TypeScript,...`   |
| `github`   | GitHub profile URL                   | —                        |
| `twitter`  | Twitter/X profile URL                | —                        |
| `linkedin` | LinkedIn profile URL                 | —                        |
| `discord`  | Discord username                     | —                        |

---

## 🎭 Themes

| Theme    | Style                              | Preview URL                                      |
|----------|------------------------------------|--------------------------------------------------|
| `anime`  | Purple nebula + sword + magic circle | `?theme=anime`                                 |
| `cyber`  | Matrix green rain + scanlines      | `?theme=cyber`                                   |
| `neon`   | Hot pink / electric purple         | `?theme=neon`                                    |
| `kawaii` | Soft pastel pink + hearts          | `?theme=kawaii`                                  |

---

## 🛠 Local Development

```bash
git clone https://github.com/yourname/github-card-api
cd github-card-api
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the live preview + customizer UI.

The API endpoint: `http://localhost:3000/api/card`

---

## 📁 Project Structure

```
github-card-api/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Preview + customizer UI
│   └── api/
│       └── card/
│           └── route.ts    # SVG card API (Edge Runtime)
├── lib/
│   └── generateCard.ts     # SVG generation for all themes
├── next.config.js
└── package.json
```

---

## 📐 Card Dimensions

- **Size**: 960 × 274px SVG (scales to any size in markdown)
- **Format**: `image/svg+xml` with CORS headers
- **Caching**: `s-maxage=3600, stale-while-revalidate=86400`
- **Runtime**: Edge (fast, globally distributed)

---

## 🔧 Customization

All card generation lives in `lib/generateCard.ts`. Each theme is a separate function:

- `animeCard()` — the Titan Apex design (purple nebula, magic circle, sword)
- `cyberCard()` — Matrix rain aesthetic
- `neonCard()` — Hot pink / electric purple
- `kawaiiCard()` — Soft pastel with floating hearts

To add a new theme, add a new function and register it in `generateCard()`.

---

## 📄 License

MIT — free for personal and commercial use.
