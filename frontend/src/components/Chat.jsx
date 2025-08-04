import { useEffect, useState } from 'react';
import { socket } from '../socket';

export default function Chat({ username, room, onLeave }) {
    const [message, setMessage] = useState('');
    const [chat, setChat] = useState([]);
    const [typingUsers, setTypingUsers] = useState([]);

    useEffect(() => {
        socket.emit('join_room', { username, room });

        socket.on('receive_message', (data) => {
            setChat(prev => [...prev, data]);
        });

        socket.on('typing', ({ username, isTyping }) => {
            setTypingUsers(prev =>
                isTyping
                    ? [...new Set([...prev, username])]
                    : prev.filter(name => name !== username)
            );
        });

        return () => {
            socket.off('receive_message');
            socket.off('typing');
        };
    }, [username, room]);

    const sendMessage = () => {
        if (!message.trim()) return;
        socket.emit('send_message', { message });
        setMessage('');
    };

    const handleTyping = (e) => {
        setMessage(e.target.value);
        socket.emit('typing', true);
        setTimeout(() => socket.emit('typing', false), 1000);
    };

    const handleLeaveRoom = () => {
        socket.disconnect(); // disconnect from server
        onLeave(); // return to join screen
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Room: {room} | User: {username}</h2>
            <button onClick={handleLeaveRoom} style={{ marginBottom: 10 }}>🚪 Leave Room</button>
            <div style={{ minHeight: 200, border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
                {chat.map((msg, i) => (
                    <p key={i} style={{ color: msg.system ? 'gray' : 'black' }}>
                        {msg.system
                            ? <em>{msg.message}</em>
                            : <><strong>{msg.username}:</strong> {msg.message}</>}
                    </p>
                ))}
                {typingUsers.length > 0 && (
                    <p><em>{typingUsers.join(', ')} typing...</em></p>
                )}
            </div>
            <input
                value={message}
                onChange={handleTyping}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type message..."
                style={{ width: '80%' }}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
}
