# Real-Time Chat Application

A modern, real-time chat application similar to Slack, built with Next.js, Node.js, Express, and Socket.IO. This application demonstrates real-time bidirectional communication using WebSockets, featuring instant messaging, user presence indicators, and typing indicators.

## Features

✨ **Key Features:**
- 🔐 Simple nickname-based authentication (no registration required)
- 🏠 Multiple chat rooms (General, Random, Support, Tech)
- 💬 Real-time messaging with instant updates
- 👥 User presence indicators (shows who's online)
- ⌨️ "Typing..." indicators when users are composing messages
- 🎨 Modern, responsive UI built with Tailwind CSS
- 🔄 Automatic message history loading (last 50 messages)
- 🔔 Join/leave notifications
- 🚪 Ability to create custom rooms

## Tech Stack

### Frontend
- **Next.js 14** - React framework
- **Socket.IO Client** - Real-time communication
- **Tailwind CSS** - Styling
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express** - Web server framework
- **Socket.IO** - WebSocket library
- **CORS** - Cross-origin resource sharing

## Project Structure

```
TAREA S15/
├── frontend/              # Next.js frontend application
│   ├── pages/
│   │   ├── index.js      # Login/nickname page
│   │   ├── rooms.js      # Room selection page
│   │   └── chat.js       # Main chat interface
│   ├── styles/
│   │   └── globals.css   # Global styles with Tailwind
│   ├── package.json
│   └── ...
├── backend/               # Node.js backend server
│   ├── server.js         # Main server file with Socket.IO
│   ├── package.json
│   └── ...
└── README.md             # This file
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` in the backend directory:
```bash
copy .env.example .env
```

Or create a `.env` file manually with:
```env
PORT=3001
CLIENT_URL=http://localhost:3000
```

4. Start the backend server:
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

The backend server will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env.local` in the frontend directory:
```bash
copy .env.example .env.local
```

Or create a `.env.local` file manually with:
```env
NEXT_PUBLIC_SERVER_URL=http://localhost:3001
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

5. Open your browser and visit `http://localhost:3000`

## Usage

### Getting Started

1. **Enter Your Username**: On the home page, enter a username (minimum 2 characters)
2. **Select a Room**: Choose from popular rooms (General, Random, Support, Tech) or create your own custom room
3. **Start Chatting**: Join the chat room and start sending messages in real-time!

### Features in Action

- **Real-time Messaging**: Messages appear instantly for all users in the same room
- **User Presence**: See who's currently online in the sidebar
- **Typing Indicators**: Watch when other users are typing messages
- **Notifications**: Get notified when users join or leave the room
- **Message History**: See the last 50 messages when joining a room

## Socket.IO Events

### Client to Server Events
- `join-room` - Join a specific chat room
- `new-message` - Send a new message to the room
- `typing-start` - Notify that user is typing
- `typing-stop` - Notify that user stopped typing

### Server to Client Events
- `room-joined` - Confirmation of joining room with messages and users
- `message-received` - Receive a new message
- `user-connected` - Notification when a user joins
- `user-disconnected` - Notification when a user leaves
- `user-typing` - User is typing indicator
- `user-stopped-typing` - User stopped typing indicator
- `error` - Error message from server

## API Endpoints

### GET `/api/rooms`
Returns a list of all available chat rooms.

**Response:**
```json
{
  "rooms": ["general", "random", "support", "tech"]
}
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 3001)
- `CLIENT_URL` - Frontend URL for CORS (default: http://localhost:3000)

### Frontend (.env.local)
- `NEXT_PUBLIC_SERVER_URL` - Backend server URL (default: http://localhost:3001)

## Development

### Backend Development
```bash
cd backend
npm run dev  # Starts server with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts Next.js dev server with hot reload
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

**Backend:**
```bash
cd backend
npm start
```

## Troubleshooting

### Connection Issues
- Ensure backend is running on port 3001 before starting frontend
- Check that both `.env` files are configured correctly
- Verify CORS settings if accessing from different domains

### Port Already in Use
- Backend: Change `PORT` in backend/.env
- Frontend: Next.js will prompt for alternative port

### Socket.IO Connection Failures
- Check browser console for WebSocket errors
- Verify `NEXT_PUBLIC_SERVER_URL` matches your backend URL
- Ensure firewall isn't blocking WebSocket connections

## Future Enhancements

- 💾 Message persistence with database
- 🔐 User authentication and profiles
- 📎 File uploads and sharing
- 🔔 Push notifications
- 📱 Mobile-responsive improvements
- 🎨 Custom themes
- 🔍 Message search functionality
- 👤 User avatars and profiles

## License

This project is created for educational purposes.

## Contributors

Created as part of an assignment demonstrating real-time communication with WebSockets.

---

**Note**: This is a development/prototype project. For production use, consider implementing proper authentication, database persistence, error handling, and security measures.
