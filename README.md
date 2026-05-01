# 💬 Real-time Chat — RealTalk

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.7-010101?logo=socket.io)](https://socket.io/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=nodedotjs)](https://nodejs.org/)

**Real-time чат с возможностью общаться в реальном времени в разных комнатах.**

---

## 📸 Скриншоты

| Главный экран | Чат в темной теме |
|---------------|-------------------|
| *[![alt text](images/image.png)]* | *[![alt text](images/image1.png)]* |

---

## ✨ Функционал

| Фича | Описание |
|------|----------|
| 💬 **Real-time сообщения** | Мгновенная отправка и получение сообщений через WebSocket |
| 🚪 **Несколько комнат** | Общий чат, Рандом и Помощь — выбирай тему |
| 👥 **Пользователи онлайн** | Видишь, кто сейчас в комнате |
| ✍️ **Индикатор печати** | Показывает, когда собеседник набирает текст |
| 🌙 **Тёмная тема** | Глаза не устают по вечерам |
| 🌍 **Адаптивный дизайн** | Работает на телефоне, планшете и компьютере |
| ⚡ **Высокая производительность** | Vite + React + оптимизированный Socket.IO |

---

## 🛠 Технологии

### Фронтенд
- **React 18** — библиотека для интерфейсов
- **TypeScript** — типизация и надёжность
- **Socket.IO Client** — WebSocket соединение
- **Vite** — быстрая сборка
- **TailwindCSS** — стилизация

### Бекенд
- **Node.js** — серверная среда
- **Express** — веб-фреймворк
- **Socket.IO** — real-time события
- **TypeScript** — типобезопасный код

---

## 📂 Структура проекта
realtime-chat/
├── backend/ # Node.js сервер
│ ├── src/
│ │ └── index.ts # Точка входа
│ ├── package.json
│ └── tsconfig.json
│
├── frontend/ # React приложение
│ ├── src/
│ │ ├── components/ # Все компоненты
│ │ ├── App.tsx
│ │ └── main.tsx
│ ├── package.json
│ └── vite.config.ts
│
└── README.md


---

## 🖥 Локальный запуск

### Требования
- Node.js 18+
- npm


Запуск
Терминал 1 — Бекенд:

bash
cd backend
npm run dev
Сервер запустится на http://localhost:3001

Терминал 2 — Фронтенд:

bash
cd frontend
npm run dev
Приложение запустится на http://localhost:5173

Открой два окна браузера и начинай общаться!

### Установка

```bash
# Клонируем репозиторий
git clone https://github.com/Angel0070/realtime-chat.git
cd realtime-chat

# Устанавливаем зависимости для бекенда
cd backend
npm install

# Устанавливаем зависимости для фронтенда
cd ../frontend
npm install