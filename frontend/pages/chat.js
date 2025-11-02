import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import io from 'socket.io-client';
import { FiSend, FiArrowLeft, FiUsers } from 'react-icons/fi';
import { MdOutlineExitToApp } from 'react-icons/md';

export default function Chat() {
  const router = useRouter();
  const { room } = router.query;
  
  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [usersInRoom, setUsersInRoom] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const hasSentTypingRef = useRef(false);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    
    if (!storedUsername || !room) {
      if (!storedUsername) {
        router.push('/');
      } else if (!room) {
        router.push('/rooms');
      }
      return;
    }

    setUsername(storedUsername);

    // Initialize socket connection
    const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001';
    const newSocket = io(serverURL, {
      transports: ['websocket', 'polling']
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
      
      // Join the room
      newSocket.emit('join-room', {
        roomName: room,
        username: storedUsername
      });
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    newSocket.on('room-joined', (data) => {
      console.log('Room joined:', data);
      setMessages(data.messages || []);
      setUsersInRoom(data.usersInRoom || []);
    });

    newSocket.on('message-received', (message) => {
      setMessages((prev) => [...prev, message]);
      scrollToBottom();
    });

    newSocket.on('user-connected', (data) => {
      console.log('User connected:', data.username);
      setUsersInRoom(data.usersInRoom);
      
      // Add notification message
      const notification = {
        id: `notification-${Date.now()}`,
        username: 'System',
        message: `${data.username} joined the room`,
        timestamp: new Date().toISOString(),
        isNotification: true
      };
      setMessages((prev) => [...prev, notification]);
      scrollToBottom();
    });

    newSocket.on('user-disconnected', (data) => {
      console.log('User disconnected:', data.username);
      setUsersInRoom(data.usersInRoom);
      
      // Add notification message
      const notification = {
        id: `notification-${Date.now()}`,
        username: 'System',
        message: `${data.username} left the room`,
        timestamp: new Date().toISOString(),
        isNotification: true
      };
      setMessages((prev) => [...prev, notification]);
      scrollToBottom();
    });

    newSocket.on('user-typing', (data) => {
      setTypingUsers((prev) => {
        if (!prev.includes(data.username)) {
          return [...prev, data.username];
        }
        return prev;
      });

      // Remove typing indicator after 3 seconds
      setTimeout(() => {
        setTypingUsers((prev) => prev.filter((user) => user !== data.username));
      }, 3000);
    });

    newSocket.on('user-stopped-typing', (data) => {
      setTypingUsers((prev) => prev.filter((user) => user !== data.username));
    });

    newSocket.on('error', (error) => {
      console.error('Socket error:', error);
      alert(error.message || 'An error occurred');
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      newSocket.disconnect();
    };
  }, [room, router]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !socket) return;

    socket.emit('new-message', {
      message: newMessage.trim()
    });

    setNewMessage('');
    hasSentTypingRef.current = false;

    // Clear typing indicator
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };

  const handleTyping = (value) => {
    setNewMessage(value);

    // Send typing start event
    if (!hasSentTypingRef.current && socket) {
      socket.emit('typing-start');
      hasSentTypingRef.current = true;
    }

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Send typing stop event after user stops typing for 1 second
    typingTimeoutRef.current = setTimeout(() => {
      if (socket && hasSentTypingRef.current) {
        socket.emit('typing-stop');
        hasSentTypingRef.current = false;
      }
    }, 1000);
  };

  const handleLeaveRoom = () => {
    if (socket) {
      socket.disconnect();
    }
    router.push('/rooms');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold flex items-center">
            <FiUsers className="mr-2" />
            {room}
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-semibold mb-2 text-gray-400">
            Online ({usersInRoom.length})
          </h3>
          <ul>
            {usersInRoom.map((user) => (
              <li key={user.socketId} className="py-1 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                {user.username}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLeaveRoom}
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg transition flex items-center justify-center"
          >
            <MdOutlineExitToApp className="mr-2" />
            Leave Room
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={handleLeaveRoom}
              className="mr-4 text-gray-600 hover:text-gray-800"
            >
              <FiArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">#{room}</h1>
          </div>
          <div className="flex items-center">
            {isConnected ? (
              <div className="flex items-center text-green-600">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Connected
              </div>
            ) : (
              <div className="flex items-center text-red-600">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                Connecting...
              </div>
            )}
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <p className="text-lg">No messages yet.</p>
                <p className="text-sm">Be the first to say something!</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`mb-4 ${
                    msg.isNotification ? 'text-center' : ''
                  }`}
                >
                  {msg.isNotification ? (
                    <div className="inline-block bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-sm">
                      {msg.message}
                    </div>
                  ) : (
                    <div className="flex">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                        {msg.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline mb-1">
                          <span className="font-semibold text-gray-800 mr-2">
                            {msg.username}
                          </span>
                          <span className="text-sm text-gray-500">
                            {formatTime(msg.timestamp)}
                          </span>
                        </div>
                        <div className="text-gray-700 bg-white rounded-lg px-4 py-2 shadow-sm">
                          {msg.message}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}

            {/* Typing indicators */}
            {typingUsers.length > 0 && (
              <div className="mb-4 text-gray-500 italic">
                {typingUsers.map((user, index) => (
                  <span key={user}>
                    {user}
                    {index < typingUsers.length - 1 ? ', ' : ' '}
                  </span>
                ))}
                {typingUsers.length === 1 ? 'is' : 'are'} typing...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 px-6 py-4">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => handleTyping(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                disabled={!isConnected}
              />
              <button
                type="submit"
                disabled={!isConnected || !newMessage.trim()}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
              >
                <FiSend className="mr-2" />
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
