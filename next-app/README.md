# Александр Евменов — CV / Portfolio

Персональное CV-портфолио на Next.js 16, React 19 и TypeScript.

## UI

Визуальная система построена на [Evangelion UI](https://www.ff.bio/ui/evangelion):
три переключаемые темы Original / Modern / Mono, EVA status readouts, badges,
segmented controls и интерактивный Hex Field (Canvas).

Стили Evangelion UI подключены отдельным CSS bundle, все правила UI scoped
под `.eu-shell`. Исходный код Hex Field и theme provider расположен в
`next-app/components/evangelion/`.

Evangelion UI распространяется под MIT License. Копия лицензии:
`third-party/evangelion-ui/LICENSE`.

## Возможности

- Переключение трёх тем Evangelion UI.
- Живой интерактивный Hex Field: Operation / Breach / Spread, реакция на указатель и intensity slider.
- Фильтры технологического стека и опыта работы.
- Раскрывающиеся карточки опыта и проектов.
- Отдельная компактная PDF-версия резюме на двух листах A4: полный опыт, достижения, проекты и сгруппированные навыки.
- Предпросмотр PDF-макета и сохранение через диалог печати браузера; интерактивная страница не используется как источник PDF.

## Локальный запуск

```bash
cd next-app
npm ci
npm run dev
```

Откройте http://localhost:3000.

## Проверка и production-сборка

```bash
npm run typecheck
npm run lint
npm run build
```

Проект использует Next.js static export и публикуется через GitHub Pages.

## Публикация

GitHub Actions автоматически собирает `next-app/out` и отправляет его в GitHub Pages.

Публичная страница: https://wewilleviloff.github.io/CV/
