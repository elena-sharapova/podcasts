# VibeCast Studio — Аудиоплеер

Клиентское приложение «Аудиоплеер» с локальным API. Проект выполнен по учебному ТЗ Skillbox.

## Структура

```
podcasts/
├── audio-player/    — фронтенд (TypeScript, Redom, Vite)
└── express-backend/ — API-сервер (Express)
```

## Быстрый старт

### 1. Бэкенд

```bash
cd express-backend
npm install
npm start
```

API доступен на `http://localhost:8000/api`.

### 2. Фронтенд

```bash
cd audio-player
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.

## Функциональность

- Регистрация и авторизация (JWT)
- Список треков с поиском
- Пагинация на десктопе, ленивая подгрузка на мобильных
- Избранное
- Профиль пользователя
- Аудиоплеер: воспроизведение, перемотка, next/prev, shuffle, repeat, громкость
- Горячие клавиши: `Space` (play/pause), `←` / `→` (±10 сек)

## Стек

| Часть | Технологии |
|-------|------------|
| Клиент | TypeScript, Redom, Vite, BEM |
| Сервер | Node.js, Express, JWT, bcrypt |

## Скрипты (audio-player)

```bash
npm run dev      # dev-сервер
npm run build    # production-сборка
npm run preview  # предпросмотр сборки
npm run lint     # ESLint
```

## API

| Метод | Endpoint | Описание |
|-------|----------|----------|
| POST | `/api/register` | Регистрация |
| POST | `/api/login` | Авторизация |
| GET | `/api/tracks` | Список треков |
| GET | `/api/favorites` | Избранное (Bearer token) |
| POST | `/api/favorites` | Добавить в избранное |
| DELETE | `/api/favorites` | Удалить из избранного |

## Автор

[elena-sharapova](https://github.com/elena-sharapova)
