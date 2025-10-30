# Developer Guide — Kodix Blogpage Site (Frontend + Backend)

Цей документ служить швидким керівництвом для розробників, які приєднуються до проекту. Він описує структуру репозиторію, як запускати сервіс, ключові архітектурні рішення, правила стилю коду та рекомендації з безпеки/деплою.

Усі інструкції розраховані на Windows (PowerShell) та Node.js 18+.

---

## Зміст
- Що в репозиторії
- Швидкий старт
- Фронтенд
  - Структура
  - Запуск
  - Стилі
  - Компонентні конвенції
  - Auth / State
- Бекенд
  - Структура
  - Запуск
  - Маршрути / сервіси
  - Auth
- CI / Build / Lint
- Корисні підказки і "зомбі"-шукання
- Безпека і production-рекомендації
- Далі — чеклисти і контакти

---

## Що в репозиторії
- `backend/` — простий Express API:
  - `server.js` — мінімальний ентрипойнт, підключає роутери
  - `routes/` — маршрути (posts, comments, auth)
  - `services/` — логіка і зовнішні інтеграції (jsonplaceholder shim)
  - `middleware/` — jwtGuard
- `frontend/` — Vite + React:
  - `src/` — весь код додатку
  - `src/components/` — повторно використовувані компоненти
  - `src/pages/` — сторінки/маршрути
  - `src/auth/` — AuthContext + useAuth
  - `src/api.js` — загальна обгортка для API-запитів
  - Tailwind використовується для стилів

---

## Швидкий старт (локально)
В терміналі PowerShell, в корені проекту:

1) Запуск бекенду:

```powershell
cd D:\frontend\backend
npm install
npm start    # або npm run dev якщо є nodemon
```

2) Запуск фронтенду:

```powershell
cd D:\frontend\frontend
npm install
npm run dev
# або для прод збірки
npm run build
```

Якщо ви отримуєте помилки типу `command not found`, перевірте що ви використовуєте латинські символи в команді (`cd`), і що Node/npm встановлені.

---

## Фронтенд — детально

### Структура
- `src/main.jsx` — вхідний файл. Обгортає App у BrowserRouter, AuthProvider, ErrorBoundary.
- `src/App.jsx` — роутинг (тут мають бути лише маршрути; логіку розташовуємо на рівні сторінок).
- `src/api.js` — обгортка fetch (`apiFetch`) яка:
  - додає `API_BASE` (через `import.meta.env.VITE_API_BASE`)
  - автоматично додає `Authorization` з `localStorage` якщо токен є
  - кидає помилку з полями `status` і `body` при невдалому запиті

### Запуск і перевірка
- `npm run lint` — запускає ESLint
- `npm run build` — збірка production

### Стилі
- Використовуйте Tailwind utility-класи
- Для глобальних змін — `src/index.css` / `src/App.css`
- Уникайте хардкодингу великих кастомних CSS-файлів; додавайте утиліти в `index.css` тільки якщо потрібно

### Компонентні конвенції
- Імпортуйте компоненти з відносних шляхів (`../components/...`) згідно з існуючою організацією
- Називайте компонентні файли `PascalCase.jsx` і експортуйте `export default function ComponentName()`
- Коментарі: над кожним топ-левел експортованим компонентом має бути короткий JSDoc-перегляд (що зроблено, ключові пропси)
- Пишіть компоненти як «контроловані», якщо вони отримують значення та onChange

### Auth / State
- AuthContext зберігає `token` та `user` у `localStorage`.
- Використовуйте `useAuth()` для доступу до `login`, `logout`, `isAuthenticated`.
- `apiFetch` автоматично використовує token з `localStorage`. У викликах, де потрібно явно передати token, використовуйте третій аргумент.

### Error handling
- Використовувати `try/catch` у асинхронних функціях і виводити дружні повідомлення користувачу
- Лише для девелопменту логувати `console.error`. В продакшн краще централізувати логування.

---

## Бекенд — детально

### Структура
- `server.js` — мінімальний ентрипойнт, підключає middleware і роутери
- `routes/*.js` — прості Express-роути, делегують роботу в `services`
- `services/*` — функції, що звертаються до зовнішніх API (запити до jsonplaceholder), або бізнес-логіка
- `middleware/auth.js` — `jwtGuard` middleware

### Запуск
- `node server.js` або `npm run start` у папці `backend`
- Для девелопменту рекомендується `nodemon` (додайте у devDependencies якщо потрібно)

### API / Auth
- Ендпоїнти:
  - `GET /api/posts?limit=n` — список постів (публічно)
  - `GET /api/posts/:id` — деталі поста + comments (захищено JWT)
  - `GET /api/comments?postId=...` — коментарі
  - `POST /api/auth/register` — реєстрація (повертає token+user)
  - `POST /api/auth/login` — логін (token+user)
- JWT:
  - Підписується JWT у `authService` з секретом `process.env.JWT_SECRET` (значення за замовчуванням у dev)
  - `jwtGuard` перевіряє заголовок `Authorization: Bearer <token>` і додає `req.user`

### Практичні зауваження
- `authService` зараз використовує in-memory users array. Це нормально для demo, але:
  - Перемикнути на persistent store (SQLite / JSON file / DB) при переході у production
  - Захистіть секрети через ENV в prod

---

## CI / Lint / Testing
- Локально запускайте:
  - `npm run lint` (frontend)
  - `npm run build` — перевірка що збірка проходить
- Рекомендація: додати CI (GitHub Actions) який запускає `npm ci && npm run lint && npm run build` для фронтенду, та `npm test` / `node` для бекенду
- Тести: на даному етапі проєкт не має unit/e2e тестів — рекомендую почати з кількох unit-тестів для `apiFetch` і authService

---

## "Зомбі"-шукання та часті помилки
Поради для ревью коду перед pull request:
- Переконайтесь, що немає `console.log`/`debugger` у продакшн-коді (використовуйте `console.error` для логів помилок або централізоване логування)
- Перевірити `localStorage` операції — вони повинні бути в `try/catch` (щоб не ламати SSR/не-привілейовані середовища)
- Перевірити, чи всі ендпоїнти обробляють помилки і повертають дружній користувачу message
- У React компонентах: не оголошувати useEffect без залежностей або з неправильними залежностями
- У бекенді: не залишати plaintext секрети у коді (перемістіть у ENV)

---

## Безпека / production
- Змінити JWT_SECRET у production на довгий унікальний секрет
- Розглянути https / reverse proxy (NGINX) перед бекендом
- Обмежити CORS для production доменів
- Поставити rate-limiting на ендпоїнти auth

---
