# Quick Start Guide

This guide will help you get the Real-Time Chat Application up and running in just a few minutes.

## Prerequisites

Make sure you have Node.js (v16 or higher) installed on your system.
You can download it from [nodejs.org](https://nodejs.org/)

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
Open a new terminal window:
```bash
cd frontend
npm install
```

## Step 2: Configure Environment Variables

### Backend
Copy the example environment file:
```bash
copy .env.example .env
```

This will create a `.env` file with:
- PORT=3001
- CLIENT_URL=http://localhost:3000

### Frontend
```bash
copy .env.example .env.local
```

This will create a `.env.local` file with:
- NEXT_PUBLIC_SERVER_URL=http://localhost:3001

## Step 3: Start the Application

### Terminal 1 - Start Backend Server
```bash
cd backend
npm run dev
```

You should see:
```
Server running on port 3001
```

### Terminal 2 - Start Frontend Server
```bash
cd frontend
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000
```

## Step 4: Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

## Step 5: Start Chatting!

1. Enter a username (minimum 2 characters)
2. Select a room from the popular rooms or create your own
3. Start chatting in real-time!

## Testing Multiple Users

To test the real-time functionality with multiple users:
1. Open multiple browser tabs/windows
2. Use different usernames
3. Join the same room
4. Send messages and see them appear instantly in all tabs
5. Try typing a message - other users will see you're typing

## Troubleshooting

### "Cannot connect to server"
- Make sure the backend server is running on port 3001
- Check that your `.env.local` file has the correct server URL
- Check browser console for error messages

### "Port already in use"
- Backend: Change PORT in `.env` to a different port (e.g., 3002)
- Frontend: Next.js will automatically use the next available port

### Socket.IO connection issues
- Make sure both servers are running
- Check that CORS settings in `backend/server.js` allow your frontend URL
- Try refreshing the browser

## Stopping the Servers

To stop the servers, press `Ctrl+C` in each terminal window.

---

Need more help? Check the full [README.md](README.md) for detailed information.
