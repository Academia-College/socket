# Socket.IO Chat App – Backend (Node.js + Express)

This is the backend server for a real-time chat application built with **Node.js**, **Express**, and **Socket.IO**. It supports multiple rooms, typing indicators, and message broadcasting using `socket.id`.

---

## 🚀 Features

- Room-based user joining (`socket.join(room)`)
- Real-time message broadcasting per room
- Username and room stored on socket context (`socket.data`)
- Typing indicator broadcast to other users in same room
- Clean disconnect event handling
- System messages for join/leave notifications

---

## 📁 Structure

```
server/
├── index.js       # Main server with all socket logic
```

---

## 🔧 Tech Stack

- Node.js
- Express
- Socket.IO

---

## 📦 Setup Instructions

1. Navigate to the `server` folder:

   ```bash
   cd server
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   node index.js
   ```

4. Server runs at:
   - `http://localhost:3001`

---

## 🔄 Socket Events (with Logic)

| Event Name     | Description                                                  |
| -------------- | ------------------------------------------------------------ |
| `connection`   | On socket connect, log ID                                    |
| `join_room`    | Save username and room in `socket.data`, and `socket.join()` |
| `send_message` | Emits message to everyone in the room                        |
| `typing`       | Emits typing status to others in room                        |
| `disconnect`   | Emits system message when user disconnects                   |

---

## 🔐 Data Stored on Socket

```js
socket.data = {
  username: "John",
  room: "general",
};
```

---

## 📝 Example System Message

```json
{
  "id": "socket123",
  "message": "John joined the room.",
  "system": true
}
```

---

## 🛠 Future Additions (Suggested for Class)

- Redis Adapter for scaling sockets
- Admin-only rooms
- Mute / Kick / Ban functionality
- Message persistence with MongoDB or PostgreSQL
