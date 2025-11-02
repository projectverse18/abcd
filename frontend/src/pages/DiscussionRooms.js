import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { MessageCircle, Send, Users } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DiscussionRooms = () => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    if (selectedRoom) {
      fetchMessages(selectedRoom.id);
    }
  }, [selectedRoom]);

  const fetchRooms = async () => {
    try {
      const response = await axios.get(`${API}/discussion/rooms`);
      setRooms(response.data.rooms);
      if (response.data.rooms.length > 0) {
        setSelectedRoom(response.data.rooms[0]);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const fetchMessages = async (roomId) => {
    try {
      const response = await axios.get(`${API}/discussion/messages/${roomId}`);
      setMessages(response.data.messages);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      await axios.post(`${API}/discussion/messages`, {
        id: `msg_${Date.now()}`,
        room_id: selectedRoom.id,
        user_id: user.uid,
        user_name: user.name || user.email.split('@')[0],
        message: newMessage,
        timestamp: new Date().toISOString()
      });

      setNewMessage('');
      fetchMessages(selectedRoom.id);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Cinzel Display' }} data-testid="discussion-title">
            Discussion Rooms
          </h1>
          <p className="text-lg text-white/70">Connect with the mindful community</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4" data-testid="rooms-list">
            {rooms.map((room) => (
              <button key={room.id} onClick={() => setSelectedRoom(room)} className={`w-full glass p-4 rounded-xl text-left hover:border-[#00FFC6]/50 transition-colors ${selectedRoom?.id === room.id ? 'border-2 border-[#00FFC6]' : 'border border-transparent'}`} data-testid={`room-${room.id}`}>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#00FFC6] mt-1" />
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{room.name}</div>
                    <div className="text-sm text-white/60">{room.description}</div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-white/50">
                      <Users className="w-3 h-3" />
                      {room.participants?.length || 0} members
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 glass rounded-2xl overflow-hidden" data-testid="chat-area">
            {selectedRoom ? (
              <>
                <div className="border-b border-white/10 p-6">
                  <h2 className="text-2xl font-semibold" style={{ fontFamily: 'Cinzel Display' }}>{selectedRoom.name}</h2>
                  <p className="text-sm text-white/60">{selectedRoom.description}</p>
                </div>

                <div className="h-[400px] overflow-y-auto p-6 space-y-4" data-testid="messages-area">
                  {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.user_id === user.uid ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] ${msg.user_id === user.uid ? 'chat-user' : 'chat-ai'} p-4`}>
                        {msg.user_id !== user.uid && <div className="text-xs text-[#00FFC6] mb-1">{msg.user_name}</div>}
                        <div>{msg.message}</div>
                        <div className="text-xs opacity-50 mt-1">{new Date(msg.timestamp).toLocaleTimeString()}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 p-4">
                  <div className="flex gap-2">
                    <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && sendMessage()} placeholder="Share your thoughts..." className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white" data-testid="message-input" />
                    <button onClick={sendMessage} className="btn-primary px-6" data-testid="send-message-button">
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-[500px] flex items-center justify-center text-white/50">Select a room to start chatting</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionRooms;
