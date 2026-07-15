# ChatBoard Frontend Plan

## Tech Stack
- React 19 + Vite
- React Router v7 (URL-driven: `/chat/:chatId`)
- Tailwind CSS v4
- react-markdown with rehype-highlight for message rendering
- Fetch API (no extra HTTP lib)

## File Structure
```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── config/constants.js
│   ├── context/AuthContext.jsx
│   ├── api/
│   │   ├── client.js
│   │   ├── auth.js
│   │   ├── chats.js
│   │   └── admin.js
│   ├── hooks/
│   │   ├── useChats.js
│   │   └── useAdmin.js
│   ├── components/
│   │   ├── layout/AppLayout.jsx, Sidebar.jsx, ProtectedRoute.jsx
│   │   ├── auth/LoginForm.jsx, RegisterForm.jsx
│   │   ├── chat/ChatList.jsx, ChatWindow.jsx, MessageBubble.jsx, ChatInput.jsx
│   │   ├── admin/DashboardStats.jsx, UserTable.jsx, AdminRoute.jsx
│   │   └── ui/Button.jsx, Input.jsx, Spinner.jsx
│   └── pages/
│       ├── LoginPage.jsx
│       ├── RegisterPage.jsx
│       ├── ChatPage.jsx
│       └── AdminPage.jsx
```

## Features
- JWT auth with localStorage persistence
- Chat list sidebar with create/delete
- Chat window with auto-scroll, markdown rendering
- Admin dashboard with stats + user management
- Responsive: sidebar slides in on mobile
- Auto-title from first message (truncate to ~40 chars)

## Implementation Order
1. Scaffold project (Vite + deps)
2. API client + config
3. Auth context + auth API
4. UI primitives (Button, Input, Spinner)
5. Auth pages (Login, Register)
6. Layout (AppLayout, Sidebar, ProtectedRoute)
7. Chat API + useChats hook
8. Chat components (ChatList, ChatWindow, MessageBubble, ChatInput)
9. Chat page
10. Admin API + useAdmin hook
11. Admin components (DashboardStats, UserTable)
12. Admin page
