import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([
    { id: '1', sender: 'sarah_arch', content: 'Hey Alex, just pushed the updated Socket cleanup branch!', time: '10:14 AM' },
    { id: '2', sender: 'alex_developer', content: 'Awesome Sarah! Running AI review checks on it now.', time: '10:16 AM' }
  ]);

  useEffect(() => {
    const newSocket = io(window.location.origin, {
      autoConnect: true,
      reconnectionAttempts: 3
    });

    newSocket.on('connect', () => {
      console.log('⚡ Connected to CodeForge WebSocket server');
    });

    newSocket.on('receive_message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  const sendMessage = (roomId, content, sender = 'alex_developer') => {
    const msgObj = {
      id: Date.now().toString(),
      sender,
      content,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, msgObj]);
    if (socket) {
      socket.emit('send_message', { roomId, message: msgObj });
    }
  };

  return (
    <SocketContext.Provider value={{ socket, messages, sendMessage }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
