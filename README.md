# Post Blog
Навчальний CRUD-застосунок на Node.js, Express, EJS та MongoDB (MVC).

## Запуск
1. Встановіть Node.js 20+ та MongoDB Community або створіть кластер MongoDB Atlas.
2. Відкрийте папку проєкту у VS Code, виконайте `npm install`.
3. Скопіюйте `.env.example` у `.env`. Вкажіть `MONGODB_URI` (для Atlas використайте рядок підключення з власними обліковими даними). Для локальної бази запустіть MongoDB.
4. Виконайте `npm run dev` або `npm start`.
5. Відкрийте http://localhost:3000.

## MVC
- models — схема та модель MongoDB.
- views — EJS-шаблони.
- controllers — CRUD-операції.
- routes — HTTP-маршрути.
- app.js — конфігурація та запуск сервера.

## GitHub і Render
Створіть порожній репозиторій GitHub та виконайте `git init`, `git add .`, `git commit -m "Initial commit"`, `git branch -M main`, `git remote add origin <URL вашого репозиторію>`, `git push -u origin main`.
У Render створіть Web Service з цього репозиторію, задайте Build Command `npm install`, Start Command `npm start`, додайте змінну середовища MONGODB_URI з Atlas. Налаштуйте доступ до Atlas для сервера Render. Не публікуйте .env. Виберіть безкоштовний тариф, якщо доступний. Після розгортання перевірте створення, редагування, видалення та збереження постів після перезапуску.

Демонстраційний застосунок без авторизації: усі відвідувачі можуть змінювати пости.
