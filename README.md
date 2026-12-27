# PaperRead Official Website

Official introduction website (Single Page Application) for the open-source local-first AI research workspace **[PaperRead](https://github.com/YuriyLin/PaperRead)** (`v1.5.6`).

繁體中文｜English bilingual interface with **Paper Light Mode** and **Dark Mode** switching.

---

## Features

- **Demo video**: an 82-second recording of the real app in six chapters, with captions in both languages. Phones get a square version (`demo-phone.mp4`). It plays only while visible, and never on its own when the visitor prefers reduced motion.
- **Feature deck**: fourteen features, one slide each, with real screenshots. Works with the arrow keys, buttons and thumbnails.
- **AI choices**: no AI, local CLI tools, cloud APIs and local models, plus the optional MinerU engine.
- **Data and privacy**: what is stored in `~/PaperRead` and when the app goes online.
- **Install**: picks Windows, macOS or Linux for the visitor, with Docker commands to copy.
- **FAQ, credits and changelog**, including credit to EasyRead.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Plain CSS in `src/index.css` on top of the Tailwind CSS v4 reset
- **Icons**: `lucide-react`

---

## New Releases

The version in the header, installer names and Docker commands comes from the latest published PaperRead release, so no change is needed here. `FALLBACK_VERSION` in `src/i18n/content.ts` is only used when GitHub cannot be reached. The short "recent updates" list in the same file is written by hand.

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# TypeScript check
npm run lint

# Build production static files into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Deploy on GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml` and relative asset configuration in `vite.config.ts`.

### Setup Steps

1. Push this repository to GitHub (default branch: `main`).
2. Open your repository on GitHub and go to **Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, select **GitHub Actions**.
4. Every push to `main` (or manual trigger via **Actions** → **Deploy to GitHub Pages** → **Run workflow**) will automatically:
   - Install dependencies (`npm ci`)
   - Run TypeScript verification (`npm run lint`)
   - Detect your repository subpath (`/<repo-name>/` or `/` for `<username>.github.io`) and run `npm run build`
   - Publish `./dist` to GitHub Pages.

> Tip: If you deploy manually to another subpath, set `VITE_BASE_PATH=/your-subpath/` before running `npm run build`.

---

## Project Structure

```text
├── .github/workflows/deploy.yml  # GitHub Pages CI/CD workflow
├── public/paperread/             # Logo, demo video (demo/) and slide screenshots (slides/)
├── src/
│   ├── components/               # Page sections
│   ├── i18n/content.ts           # Traditional Chinese and English copy, video captions
│   ├── useLatestVersion.ts       # Reads the current version from the latest PaperRead release
│   ├── App.tsx                   # Theme, language, OS detection, page composition
│   └── index.css                 # Theme tokens and styles
├── index.html                    # Entry HTML & metadata
└── vite.config.ts                # Vite configuration with dynamic GitHub Pages base
```

---

## License & Credits

- Website code is open-sourced under the **MIT License**.
- Showcases the **[YuriyLin/PaperRead](https://github.com/YuriyLin/PaperRead)** open-source project (built upon **EasyRead**).
