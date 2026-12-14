# Александр Евменов — CV / Portfolio

Публичное CV-портфолио: https://wewilleviloff.github.io/CV/

## Технологии

- Next.js 16 App Router
- React 19 + TypeScript
- Evangelion UI — Original / Modern / Mono, интерактивный Hex Field
- CSS scoped styles, Lucide icons, Next Font
- Статический экспорт для GitHub Pages

## Разработка

```bash
cd next-app
npm ci
npm run dev
```

Проверки и сборка:

```bash
npm run typecheck
npm run lint
npm run build
```

## Структура

- `next-app/` — приложение и компоненты CV.
- `next-app/components/evangelion/` — Hex Field и theme provider Evangelion UI.
- `next-app/styles/evangelion.css` — CSS distribution Evangelion UI.
- `third-party/evangelion-ui/LICENSE` — MIT license.

GitHub Actions автоматически собирает `next-app/out` и публикует сайт на GitHub Pages.
