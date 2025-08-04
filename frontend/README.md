# Socket.IO Chat App – Frontend (React + Vite)

This is the frontend part of a real-time chat application built using **React**, **Vite**, and **Socket.IO**. It supports chat rooms, typing indicators, and socket ID-based messaging.

---

## 🚀 Features

- Join a room with a custom username
- See real-time messages from others in the same room
- Typing indicators for active users
- User identification via `socket.id`
- Disconnect handling with system messages

---

## 📁 Structure

```
src/
├── components/
│   ├── Chat.jsx         # Main chat interface
│   └── JoinRoom.jsx     # Form to enter username and room
├── App.jsx              # Main layout
└── main.jsx             # App entry point
```

---

## 🔧 Tech Stack

- React (Hooks)
- Vite (fast dev server)
- Socket.IO Client

---

## 📦 Setup Instructions

1. Navigate to the `frontend` folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

4. Open the app:
   - Go to `http://localhost:5173`

---

## 🔄 Events Used

| Event Name        | Direction       | Description                         |
| ----------------- | --------------- | ----------------------------------- |
| `join_room`       | client → server | Sends username and room info        |
| `receive_message` | server → client | Displays messages from users/system |
| `send_message`    | client → server | Sends message input                 |
| `typing`          | bidirectional   | Typing status broadcasted in room   |

---
