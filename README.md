# wami-website

Marketing site for Wami, the live map of what’s happening tonight in Abidjan. Built with Vue 3 and Vite.

## Pages

English and French share the same screens. `/` redirects to `/en`. The header switcher keeps the current page when the language changes.

| Page | English | French |
| --- | --- | --- |
| Home | `/en` | `/fr` |
| Privacy | `/en/privacy` | `/fr/privacy` |
| Terms and conditions | `/en/terms` | `/fr/terms` |

The home page covers the map preview, features, events, communities, and the download block. Privacy and terms share one layout, with a table of contents. Copy for both languages lives in `src/locales/en.js` and `src/locales/fr.js`.

## Favicon

`public/favicon.svg` is the Wami wordmark: cream **wami** on the dark background, with the orange dot on the i. `public/favicon.ico` is the same mark for older browsers, and `public/apple-touch-icon.png` is the home-screen icon.

## Project setup

Node `^22.18.0` or `>=24.12.0`.

```sh
npm install
```

### Development

```sh
npm run dev
```

### Production build

```sh
npm run build
```

Preview the build locally with `npm run preview`.
