# Verbatim Studio — Product Marketing & Sales Site

Zero-build, bilingual (**English / 한국어**) promotional landing page for **Verbatim Studio** (`macOS · Windows · Linux`).

## Preview Locally

```bash
npx serve .
```

Or simply open `index.html` in any modern browser.

## Switching Embedded MP4s to YouTube Links

Once you upload `assets/videos/verbatim-studio-promo-en-v3.mp4` and `assets/videos/verbatim-studio-promo-ko-v3.mp4` to YouTube, paste their embed URLs into `YOUTUBE_EMBED_URLS` at the top of `app.js`:

```js
const YOUTUBE_EMBED_URLS = {
  en: 'https://www.youtube.com/embed/YOUR_EN_VIDEO_ID',
  ko: 'https://www.youtube.com/embed/YOUR_KO_VIDEO_ID',
};
```

## Cloudflare R2 Direct Downloads Setup

1. Create a Cloudflare R2 bucket (e.g. `verbatim-studio-releases`) and enable a Public Custom Domain (e.g. `downloads.verbatimstudio.app`) or R2 `pub-*.r2.dev` URL.
2. In your private app repo's GitHub **Settings → Secrets and variables → Actions**, add:
   - `R2_ACCOUNT_ID`
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET`
3. Set `DOWNLOAD_BASE_URL` at the top of `app.js` to `https://<your-r2-public-domain>/latest`.
4. Push a release tag (`git tag v1.0.0 && git push origin v1.0.0`) in the private app repo — GitHub Actions automatically builds macOS, Windows, and Linux commercial installers and uploads them to R2 along with `latest.json`.

## Next Step: Checkout & License Activation

Pricing buttons are currently wired to the Early Access / Free Demo modal. When ready, replace the CTA links with your **Polar.sh** Checkout URLs.
