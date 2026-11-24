# Mushroom Hunt

A small scavenger-hunt website. Ten QR codes, each one a mushroom, are printed and hidden. Players scan them with their phone; every scan adds that mushroom to their basket. When all ten have been found, a secret message appears.

Progress is stored locally in the player's browser (`localStorage`), so no accounts or server are needed. Each phone keeps its own basket.

## Pages

- `/` – the basket: progress bar, the ten mushroom slots, and the secret message once complete.
- `/m/<code>` – the page each QR code opens; it records the find and shows a mushroom fact.
- `/print` – a printable sheet with all ten QR code cards.

## Customizing

Edit `src/lib/mushrooms.ts`:

- **Secret message** – set `SECRET_MESSAGE_PLAIN` to your own text, or replace the base64 `SECRET_MESSAGE_ENCODED` value (instructions in the file).
- **Mushrooms** – names, facts, colors and the secret `code` used in each QR URL. Changing a code means reprinting that QR code.

## Tech

TanStack Start (React 19), Tailwind CSS 4, the `qrcode` package for QR generation, deployed on Netlify.

## Run locally

```bash
pnpm install
netlify dev
```

Print the QR codes from the deployed site (not localhost) so they point at the public address.
