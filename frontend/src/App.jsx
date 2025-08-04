import { useState } from 'react';
import UsernameRoomForm from './components/UsernameRoomForm';
import Chat from './components/Chat';

export default function App() {
  const [joined, setJoined] = useState(false);
  const [userData, setUserData] = useState({ username: '', room: '' });

  const handleJoin = ({ username, room }) => {
    setUserData({ username, room });
    setJoined(true);
  };

  const handleLeave = () => {
    setJoined(false);
    setUserData({ username: '', room: '' });
  };

  return (
    <div style={{ padding: 30 }}>
      {joined ? (
        <Chat
          username={userData.username}
          room={userData.room}
          onLeave={handleLeave}
        />
      ) : (
        <UsernameRoomForm onJoin={handleJoin} />
      )}
    </div>
  );
}
