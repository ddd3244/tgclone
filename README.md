# tgclone

Frontend-only клон Telegram Web. Без MTProto, без бэка — UI-заглушка с моками в `localStorage`. Отображает список чатов, переписку, поддерживает отправку сообщений (фейковый авто-ответ от собеседника), темную/светлую тему.

Стек:
- Vite + React 18 + TypeScript
- `@telegram-apps/telegram-ui` (тот же `TelegramUI`) — для базовой темы / `AppRoot`
- Свои компоненты сайдбара / чата в стиле Telegram Web

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
```

Production:

```bash
npm run build
npm run preview  # http://localhost:4173
```

## Что внутри

- `src/App.tsx` — лейаут `Sidebar + ChatView`, адаптив для мобилки
- `src/components/Sidebar.tsx` — список чатов, поиск, меню (тема, ресет)
- `src/components/ChatView.tsx` — шапка чата, лента сообщений, композер
- `src/store.ts` — стор на `useSyncExternalStore` + `localStorage`
- `src/mocks/data.ts` — стартовые чаты и сообщения

## Заметки

- Все сообщения и чаты живут в `localStorage` под ключом `tgclone-state-v1`. Сбросить — пункт *Reset chats* в меню.
- Авто-ответ срабатывает в любых private/group/bot чатах кроме *Saved Messages* и каналов.
- Для деплоя на свой сервер: `npm run build` -> отдай `dist/` любым статиком (nginx, vercel, github pages и т.д.).
