import { useState } from 'react';

export default function UsernameRoomForm({ onJoin }) {
    const [username, setUsername] = useState('');
    const [room, setRoom] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && room) {
            onJoin({ username, room });
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <input placeholder="Room" value={room} onChange={(e) => setRoom(e.target.value)} required />
            <button type="submit">Join Chat</button>
        </form>
    );
}
