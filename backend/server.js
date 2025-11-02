const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// CORS configuration
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
});

app.use(cors());
app.use(express.json());

// Store users in rooms
const rooms = new Map();

// Helper function to get room info
function getRoomInfo(roomName) {
  if (!rooms.has(roomName)) {
    rooms.set(roomName, {
      users: new Map(),
      messages: []
    });
  }
  return rooms.get(roomName);
}

// Socket.IO connection handler
io.on('connection', (socket) => {
  console.log('New connection:', socket.id);

  // Handle user joining a room
  socket.on('join-room', (data) => {
    const { roomName, username } = data;

    // Validation
    if (!username || username.trim() === '') {
      socket.emit('error', { message: 'Username is required' });
      return;
    }

    if (!roomName || roomName.trim() === '') {
      socket.emit('error', { message: 'Room name is required' });
      return;
    }

    // Store socket info
    socket.roomName = roomName;
    socket.username = username;

    // Join the room
    socket.join(roomName);
    const room = getRoomInfo(roomName);
    
    // Add user to room
    room.users.set(socket.id, {
      username,
      socketId: socket.id,
      joinedAt: new Date()
    });

    // Notify other users in the room
    socket.to(roomName).emit('user-connected', {
      username,
      usersInRoom: Array.from(room.users.values())
    });

    // Send room info to the joining user
    socket.emit('room-joined', {
      roomName,
      usersInRoom: Array.from(room.users.values()),
      messages: room.messages.slice(-50) // Last 50 messages
    });

    console.log(`${username} joined room: ${roomName}`);
  });

  // Handle new messages
  socket.on('new-message', (data) => {
    const { message } = data;

    // Validation
    if (!message || message.trim() === '') {
      socket.emit('error', { message: 'Message cannot be empty' });
      return;
    }

    if (!socket.roomName) {
      socket.emit('error', { message: 'You must join a room first' });
      return;
    }

    const room = getRoomInfo(socket.roomName);
    const messageObj = {
      id: Date.now().toString(),
      username: socket.username,
      message: message.trim(),
      timestamp: new Date().toISOString()
    };

    // Store message
    room.messages.push(messageObj);

    // Broadcast to all users in the room
    io.to(socket.roomName).emit('message-received', messageObj);

    console.log(`Message from ${socket.username} in ${socket.roomName}: ${message}`);
  });

  // Handle typing indicator
  socket.on('typing-start', () => {
    if (socket.roomName) {
      socket.to(socket.roomName).emit('user-typing', {
        username: socket.username
      });
    }
  });

  socket.on('typing-stop', () => {
    if (socket.roomName) {
      socket.to(socket.roomName).emit('user-stopped-typing', {
        username: socket.username
      });
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    if (socket.roomName && socket.username) {
      const room = getRoomInfo(socket.roomName);
      room.users.delete(socket.id);

      // Notify other users
      socket.to(socket.roomName).emit('user-disconnected', {
        username: socket.username,
        usersInRoom: Array.from(room.users.values())
      });

      console.log(`${socket.username} left room: ${socket.roomName}`);
    }
  });
});

// API endpoint to get available rooms (optional)
app.get('/api/rooms', (req, res) => {
  const roomList = Array.from(rooms.keys());
  res.json({ rooms: roomList });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
