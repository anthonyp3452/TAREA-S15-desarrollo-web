import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FiMessageSquare, FiPlus } from 'react-icons/fi';

export default function Rooms() {
  const [username, setUsername] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('');
  const [customRoom, setCustomRoom] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const defaultRooms = [
    { name: 'general', label: '💬 General', description: 'General discussions' },
    { name: 'random', label: '🎲 Random', description: 'Random topics' },
    { name: 'support', label: '🛟 Support', description: 'Get help here' },
    { name: 'tech', label: '💻 Tech', description: 'Tech discussions' }
  ];

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (!storedUsername) {
      router.push('/');
    } else {
      setUsername(storedUsername);
    }
  }, [router]);

  const handleJoinRoom = (roomName) => {
    if (!roomName.trim()) {
      setError('Please enter or select a room name');
      return;
    }

    // Navigate to chat page with room name
    router.push(`/chat?room=${encodeURIComponent(roomName.trim())}`);
  };

  const handleCustomRoom = (e) => {
    e.preventDefault();
    handleJoinRoom(customRoom);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome, {username}!
          </h1>
          <p className="text-gray-600">Choose a room to join or create a new one</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Default Rooms */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Popular Rooms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {defaultRooms.map((room) => (
              <div
                key={room.name}
                onClick={() => handleJoinRoom(room.name)}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer border-2 border-transparent hover:border-blue-500"
              >
                <div className="flex items-center mb-2">
                  <FiMessageSquare className="text-2xl text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-800">{room.label}</h3>
                </div>
                <p className="text-gray-600">{room.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Room Creation */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <FiPlus className="text-2xl text-blue-600 mr-2" />
            Create Custom Room
          </h2>
          <form onSubmit={handleCustomRoom}>
            <div className="flex gap-2">
              <input
                type="text"
                value={customRoom}
                onChange={(e) => {
                  setCustomRoom(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                  setError('');
                }}
                placeholder="Enter room name (e.g., my-room)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
              >
                Create & Join
              </button>
            </div>
          </form>
        </div>

        {/* Logout button */}
        <div className="text-center mt-6">
          <button
            onClick={() => {
              localStorage.removeItem('username');
              router.push('/');
            }}
            className="text-gray-600 hover:text-gray-800 underline"
          >
            Use a different username
          </button>
        </div>
      </div>
    </div>
  );
}
