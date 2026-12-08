# Cost_M

Сайт-визитка: управление строительными проектами и стоимостью.
Домен — [cost-m.ru](https://cost-m.ru), хостинг — GitHub Pages.

## Стек

- **Vite** — dev-сервер и сборка
- **SCSS** — стили (дизайн-токены, компоненты)
- **Vanilla JS** — небольшие интерактивные эффекты (без jQuery и Bootstrap)
- **Inter / Manrope** — шрифты локально через `@fontsource-variable`

## Структура

```
src/
  index.html        — разметка лендинга (секции: hero, услуги, подход, обо мне, портфолио, контакты)
  js/main.js        — меню, анимации появления, активный пункт навигации, форма
  scss/             — стили: _variables, _base, _header, _hero, _services, _about, _contacts
public/
  img/              — изображения (hero, проекты, фото)
  favicon.svg       — иконка
  CNAME             — домен для GitHub Pages
index.html, assets/, img/ — собранный сайт (GitHub Pages отдаёт корень master)
```

## Команды

```bash
npm install        # установка зависимостей
npm run dev        # локальный разработческий сервер (http://localhost:5173)
npm run build      # продакшн-сборка в корень репозитория
```

## Как редактировать

- **Тексты** — в `src/index.html`; после правок выполните `npm run build`.
- **Фото** — замените файлы в `public/img/` (с теми же именами).
- **Контакты** — телефон, Telegram и e-mail в `src/index.html` (поиск по `+7 (900)` и `@cost_m`) и в `src/js/main.js` (адрес формы).
- **Цвета и шрифты** — токены в `src/scss/_base.scss` (блок `:root`).
- **Портфолио** — три карточки с примерами проектов: замените названия, описания и результаты на реальные.

## Деплой

GitHub Pages отдаёт сайт из корня ветки `master` (настройки репозитория не требуются).
Собранные файлы (`index.html`, `assets/`, `img/`, `favicon.svg`, `CNAME`) коммитятся в репозиторий.
После изменений: `npm run build` → `git add` → `git commit` → `git push`.
