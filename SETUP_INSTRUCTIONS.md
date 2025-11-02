# Detailed Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Edge)

## Step-by-Step Installation

### 1. Clone or Download the Project

If you have the project in a zip file, extract it to your desired location.

### 2. Install Backend Dependencies

Open a terminal/command prompt in the project root directory and run:

```bash
cd backend
npm install
```

**Expected output:**
```
added 123 packages, and audited 124 packages in X seconds
```

**If you encounter errors:**
- Make sure you're in the `backend` directory
- Try clearing npm cache: `npm cache clean --force`
- Try deleting `node_modules` folder and running `npm install` again

### 3. Install Frontend Dependencies

Open a **NEW** terminal window (keep the backend terminal open) and run:

```bash
cd frontend
npm install
```

**Expected output:**
```
added 456 packages, and audited 457 packages in X seconds
```

### 4. Configure Environment Variables

#### Backend Configuration

In the `backend` directory, create a `.env` file:

**Windows (PowerShell):**
```powershell
cd backend
copy .env.example .env
```

**Windows (Command Prompt):**
```cmd
cd backend
copy .env.example .env
```

**Mac/Linux:**
```bash
cd backend
cp .env.example .env
```

Verify the `.env` file contains:
```
PORT=3001
CLIENT_URL=http://localhost:3000
```

#### Frontend Configuration

In the `frontend` directory, create a `.env.local` file:

**Windows (PowerShell):**
```powershell
cd frontend
copy .env.example .env.local
```

**Windows (Command Prompt):**
```cmd
cd frontend
copy .env.example .env.local
```

**Mac/Linux:**
```bash
cd frontend
cp .env.example .env.local
```

Verify the `.env.local` file contains:
```
NEXT_PUBLIC_SERVER_URL=http://localhost:3001
```

### 5. Start the Backend Server

In the terminal where you installed backend dependencies:

```bash
npm run dev
```

**Expected output:**
```
Server running on port 3001
```

**If the port is already in use:**
- Edit `backend/.env` and change `PORT=3001` to `PORT=3002` (or another available port)
- Update `frontend/.env.local` accordingly: `NEXT_PUBLIC_SERVER_URL=http://localhost:3002`
- Restart the backend server

### 6. Start the Frontend Server

In the terminal where you installed frontend dependencies:

```bash
npm run dev
```

**Expected output:**
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

**If the port is already in use:**
- Next.js will automatically use port 3001, 3002, etc.
- Check the terminal output for the actual URL

### 7. Open the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the login page with the heading "Slack Chat".

## Testing the Application

### Basic Functionality Test

1. **Login:**
   - Enter any username (minimum 2 characters)
   - Click "Join Chat"

2. **Select a Room:**
   - Choose from the popular rooms or create a custom one
   - Click on a room to join

3. **Send Messages:**
   - Type a message in the input field
   - Press Enter or click Send
   - Message should appear instantly

### Real-Time Features Test

1. **Open Multiple Windows:**
   - Open the application in 2-3 different browser windows/tabs
   - Use different usernames
   - Join the same room

2. **Test Messaging:**
   - Send messages from one window
   - Verify they appear in all other windows instantly

3. **Test Typing Indicators:**
   - Start typing in one window
   - Other windows should show "[username] is typing..."

4. **Test User Presence:**
   - Check the sidebar in each window
   - Verify all users are listed
   - Close one window
   - Verify the user disappears from other windows

## Troubleshooting

### Backend Won't Start

**Error: "Cannot find module 'express'"**
- Solution: Run `npm install` in the `backend` directory

**Error: "Port 3001 is already in use"**
- Solution: Change PORT in `backend/.env` to an available port
- Update frontend `.env.local` accordingly

**Error: "EACCES: permission denied"**
- Solution: On Mac/Linux, try `sudo npm install`
- Or change the port to 3000+

### Frontend Won't Start

**Error: "Cannot find module 'next'"**
- Solution: Run `npm install` in the `frontend` directory

**Error: "Unexpected token"**
- Solution: Make sure Node.js version is 16 or higher
- Run `node --version` to check

### Connection Issues

**Error: "Socket.IO connection failed"**
- Make sure backend is running first
- Check that `.env.local` has the correct `NEXT_PUBLIC_SERVER_URL`
- Clear browser cache and hard refresh (Ctrl+F5 or Cmd+Shift+R)

**Messages not appearing in real-time**
- Check browser console for errors (F12)
- Verify backend is running
- Check backend terminal for error messages

### UI Issues

**Styles not loading properly**
- Run `npm install` in frontend directory
- Delete `.next` folder and run `npm run dev` again

**Page layout looks broken**
- Make sure Tailwind CSS is installed: `npm install tailwindcss`
- Run `npm run dev` to restart development server

## Common Commands Reference

### Backend
```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

### Frontend
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Development Tips

1. **Keep both terminals open** - You need both servers running simultaneously
2. **Check terminal output** - Error messages appear in the terminal
3. **Use browser DevTools** - Press F12 to open and check Console tab for errors
4. **Clear localStorage** - If you're having login issues, clear browser localStorage
5. **Hard refresh** - Use Ctrl+F5 (Windows) or Cmd+Shift+R (Mac) to bypass cache

## Next Steps

Once everything is working:
- Experiment with creating custom rooms
- Test with multiple users
- Explore the UI and features
- Check the code in `backend/server.js` and `frontend/pages/`

## Getting Help

If you're still having issues:
1. Check the README.md for more details
2. Review the QUICKSTART.md for simplified steps
3. Check browser console (F12) for specific error messages
4. Verify all files were created correctly
5. Make sure Node.js version is 16 or higher

---

Happy chatting! 🎉
