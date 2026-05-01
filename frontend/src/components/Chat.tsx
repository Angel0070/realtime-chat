import { useState, useEffect, useRef } from 'react';
import { Socket } from 'socket.io-client';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { UserList } from './UserList';
import { TypingIndicator } from './TypingIndicator';

interface Message {
  id: number;
  user: string;
  text: string;
  time: string;
  isSystem?: boolean;
}

interface ChatProps {
  socket: Socket;
  user: { id: string; name: string; room: string };
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export function Chat({ socket, user, theme, toggleTheme }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<string[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    socket.on('message', (msg: Message) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('room-users', (userList: string[]) => {
      setUsers(userList);
    });

    socket.on('user-joined', ({ users: updatedUsers }) => {
      setUsers(updatedUsers);
    });

    socket.on('user-left', ({ users: updatedUsers }) => {
      setUsers(updatedUsers);
    });

    socket.on('user-typing', ({ name, isTyping: typing }) => {
      setTypingUsers(prev => 
        typing 
          ? [...prev.filter(n => n !== name), name]
          : prev.filter(n => n !== name)
      );
    });

    return () => {
      socket.off('message');
      socket.off('room-users');
      socket.off('user-joined');
      socket.off('user-left');
      socket.off('user-typing');
    };
  }, [socket]);

  const sendMessage = (text: string) => {
    if (text.trim()) {
      socket.emit('send-message', { text, room: user.room });
      stopTyping();
    }
  };

  const handleTyping = () => {
    if (!isTyping) {
      setIsTyping(true);
      socket.emit('typing-start', { room: user.room, name: user.name });
    }
    
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    
    typingTimeoutRef.current = setTimeout(() => {
      stopTyping();
    }, 1000);
  };

  const stopTyping = () => {
    if (isTyping) {
      setIsTyping(false);
      socket.emit('typing-stop', { room: user.room, name: user.name });
    }
  };

  const leaveChat = () => {
    socket.disconnect();
    window.location.reload();
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">💬 RealTalk</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">#{user.room} • {users.length} участников</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            onClick={leaveChat}
            className="px-3 py-1 rounded-lg bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300"
          >
            Выход
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col">
          <MessageList messages={messages} currentUser={user.name} />
          {typingUsers.length > 0 && <TypingIndicator users={typingUsers} />}
          <MessageInput onSend={sendMessage} onTyping={handleTyping} />
        </div>
        <UserList users={users} currentUser={user.name} />
      </div>
    </div>
  );
}