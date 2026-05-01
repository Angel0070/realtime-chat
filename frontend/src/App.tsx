import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { Login } from './components/Login';
import { Chat } from './components/Chat';

interface User {
  id: string;
  name: string;
  room: string;
}

function App() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLogin = (name: string, room: string) => {
    const newSocket = io('http://localhost:3001');
    newSocket.emit('join-room', { name, room });
    setSocket(newSocket);
    setUser({ id: newSocket.id, name: name, room: room });
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  if (!user || !socket) {
    return <Login onLogin={handleLogin} theme={theme} toggleTheme={toggleTheme} />;
  }

  return <Chat socket={socket} user={user} theme={theme} toggleTheme={toggleTheme} />;
}

export default App;