# HH Goa 2026 Builder ID Card Generator 🛠️🌴

A fully client-side ID card generator for HH Goa 2026. Upload your photo, fill in your details, and instantly get a branded festival badge you can download as PNG and share to X.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Features

- 📸 **Photo Upload** — Drop or tap to upload (JPG, PNG, WebP, HEIC supported)
- 🎨 **Live Preview** — Canvas re-renders instantly on every keystroke
- 🎲 **Random Builder Titles** — Fun auto-generated titles with reroll
- 📥 **Download as PNG** — Real file download, not a screenshot
- 🐦 **Share to X** — Web Share API on mobile, link-with-OG-image fallback on desktop
- 📱 **Mobile-First** — Responsive, thumb-friendly layout
- 🔒 **Privacy** — Photos never leave your browser (except when explicitly sharing)

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Share-to-X Setup (Vercel Blob)

The "Share to X" fallback (desktop) uploads the card image to Vercel Blob so X's crawler can fetch the OG image. To enable this:

1. **Create a Vercel Blob store** in your Vercel project dashboard:
   - Go to **Storage** → **Create Database** → **Blob**
   - Name it something like `hh-goa-cards`

2. **Copy the token**:
   - After creation, go to the store → **Tokens** tab
   - Copy the `BLOB_READ_WRITE_TOKEN`

3. **Set the env var**:
   ```bash
   # .env.local
   BLOB_READ_WRITE_TOKEN=vercel_blob_rw_xxxxx
   ```

4. **In Vercel**: Add the same env var in your project's Settings → Environment Variables.

> **Note**: The main card generator (upload → preview → download) works fully without Vercel Blob. Only the "Share to X via link" feature needs it.

## Deploy to Vercel

```bash
# One-command deploy
vercel deploy
```

Or connect your GitHub repo in the Vercel dashboard for automatic deploys.

### Environment Variables for Production

| Variable | Required | Description |
|----------|----------|-------------|
| `BLOB_READ_WRITE_TOKEN` | For X sharing | Vercel Blob storage token |

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Canvas API** (client-side image compositing)
- **Vercel Blob** (image storage for share links)
- **heic2any** (HEIC → PNG conversion)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO
│   ├── page.tsx            # Main generator page
│   ├── globals.css         # Global styles
│   ├── api/upload/         # Image upload endpoint
│   └── card/[id]/          # Shareable card page with OG tags
├── components/
│   ├── PhotoUploader.tsx   # Upload dropzone
│   ├── CardCanvas.tsx      # Canvas rendering + download/share
│   └── CardForm.tsx        # Input form
└── lib/
    ├── builderTitles.ts    # Title list + selection logic
    ├── canvasRenderer.ts   # Core canvas drawing functions
    └── imageUtils.ts       # Image processing utilities
```

## Design

- **Colors**: Deep navy `#0a0e1a` + electric lime `#c8ff00` + hot coral `#ff4d6a`
- **Fonts**: Space Grotesk + JetBrains Mono
- **Card**: 1080×1350px, ticket-stub shape, diagonal branded band, grain texture

## License

MIT
