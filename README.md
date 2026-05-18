# Injinary Website

Marketing site for [injinary.com](https://injinary.com) — a static site served from this repo via GitHub Pages.

## Find everything

### Injinary ecosystem
| What | Where |
| --- | --- |
| Website (this repo) | https://github.com/JeanHaiz/injinary-website |
| Website (live) | https://injinary.com |
| AI Wallet — source | https://github.com/JeanHaiz/injinary-wallet |
| AI Wallet — install | https://chromewebstore.google.com/detail/injinary-wallet/emnpfdhpjmgbdgmbpcbloncillceljgp |
| SDK — npm | https://www.npmjs.com/package/@injinary-wallet/sdk |
| SDK — source | https://github.com/JeanHaiz/injinary-wallet (inside the wallet repo) |

### This repo
| File | Purpose |
| --- | --- |
| `index.html` | Landing page |
| `marketplace.html` + `marketplace.js` | Marketplace page and client-side rendering |
| `marketplace/` | Marketplace data |
| `style.css` | All styles (CSS variables at the top) |
| `script.js` | Nav, scroll reveal, mobile menu |
| `logos/`, `fonts/` | Static assets |
| `CNAME` | Custom domain for GitHub Pages |
| `TODO.md` | Outstanding work |

## Run locally

No build step. Open `index.html` directly, or serve the directory:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Pushed to `main` → GitHub Pages serves it at injinary.com (via the `CNAME` file).

## License

GPL-3.0 — see [LICENSE](LICENSE).
