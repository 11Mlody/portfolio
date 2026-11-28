# Portfolio — Mateusz Podkościelny

Strona portfolio wzorowana układem na jhey.dev (Next.js 16 + React 19 + Tailwind 4), z własną treścią i przebudowaną prezentacją projektów.

## Uruchomienie lokalne

Wymagany Node.js >= 24 (np. z nvm: `nvm install 24`).

```bash
git clone https://github.com/11Mlody/portfolio.git
cd portfolio
npm install
npm run dev
```

Strona będzie pod adresem http://localhost:3000

## Skrypty

- `npm run dev` — serwer deweloperski
- `npm run build` — build produkcyjny
- `npm run check` — lint + typecheck + build
- `npm start` — serwer produkcyjny po `build`

## Deploy

Deploy na własny serwer przez Coolify (Dockerfile w repozytorium).
