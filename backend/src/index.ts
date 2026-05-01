import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());

interface User {
  id: string;
  name: string;
  room: string;
}

const users: Map<string, User> = new Map();

io.on('connection', (socket) => {
  console.log(`✅ Пользователь подключился: ${socket.id}`);

  socket.on('join-room', ({ name, room }: { name: string; room: string }) => {
    const user = { id: socket.id, name, room };
    users.set(socket.id, user);
    socket.join(room);

    socket.to(room).emit('user-joined', { name, users: getUsersInRoom(room) });
    io.to(socket.id).emit('room-users', getUsersInRoom(room));
    
    io.to(socket.id).emit('message', {
      id: Date.now(),
      user: '🤖 Bot',
      text: `Добро пожаловать в комнату "${room}", ${name}!`,
      time: new Date().toLocaleTimeString(),
      isSystem: true
    });
    
    console.log(`📥 ${name} присоединился к ${room}`);
  });

  socket.on('send-message', ({ text, room }) => {
    const user = users.get(socket.id);
    if (user && text.trim()) {
      const message = {
        id: Date.now(),
        user: user.name,
        text: text.trim(),
        time: new Date().toLocaleTimeString(),
        isSystem: false
      };
      io.to(room).emit('message', message);
    }
  });

  socket.on('typing-start', ({ room, name }) => {
    socket.to(room).emit('user-typing', { name, isTyping: true });
  });
  
  socket.on('typing-stop', ({ room, name }) => {
    socket.to(room).emit('user-typing', { name, isTyping: false });
  });

  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      io.to(user.room).emit('user-left', { 
        name: user.name, 
        users: getUsersInRoom(user.room) 
      });
      console.log(`❌ ${user.name} отключился`);
    }
  });
});

function getUsersInRoom(room: string): string[] {
  const usersInRoom: string[] = [];
  for (const [, user] of users) {
    if (user.room === room) {
      usersInRoom.push(user.name);
    }
  }
  return usersInRoom;
}

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
});