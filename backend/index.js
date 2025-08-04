const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
    },
});

io.on('connection', (socket) => {
    console.log(`🟢 Connected: ${socket.id}`);

    socket.on('join_room', ({ username, room }) => {
        socket.join(room);
        socket.data.username = username;
        socket.data.room = room;

        socket.to(room).emit('receive_message', {
            id: socket.id,
            message: `${username} joined the room.`,
            system: true,
        });
    });

    socket.on('send_message', ({ message }) => {
        const username = socket.data.username || 'Anonymous';
        const room = socket.data.room;

        io.to(room).emit('receive_message', {
            id: socket.id,
            username,
            message,
        });
    });

    socket.on('typing', (isTyping) => {
        const username = socket.data.username;
        const room = socket.data.room;

        socket.to(room).emit('typing', { username, isTyping });
    });

    socket.on('disconnect', () => {
        const { username, room } = socket.data;

        if (room) {
            socket.to(room).emit('receive_message', {
                id: socket.id,
                message: `${username || 'User'} left the room.`,
                system: true,
            });
        }

        console.log(`🔴 Disconnected: ${socket.id}`);
    });
});

server.listen(3001, () => {
    console.log('🚀 Server running on http://localhost:3001');
});
