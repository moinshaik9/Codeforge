const { Server } = require('socket.io');

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || '*',
      methods: ['GET', 'POST']
    }
  });

  const onlineUsers = new Map();

  io.on('connection', (socket) => {
    console.log(`🔌 Client connected to Socket.IO: ${socket.id}`);

    socket.on('join_room', ({ roomId, user }) => {
      socket.join(roomId);
      if (user) {
        onlineUsers.set(socket.id, { ...user, roomId });
        io.to(roomId).emit('user_joined', { user, onlineCount: onlineUsers.size });
      }
    });

    socket.on('send_message', ({ roomId, message }) => {
      io.to(roomId).emit('receive_message', message);
    });

    socket.on('repo_update', ({ repoId, updateType, data }) => {
      io.to(`repo_${repoId}`).emit('on_repo_update', { updateType, data });
    });

    socket.on('disconnect', () => {
      const user = onlineUsers.get(socket.id);
      if (user) {
        onlineUsers.delete(socket.id);
        io.to(user.roomId).emit('user_left', { user });
      }
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.IO not initialized');
  }
  return io;
};

module.exports = { initSocket, getIO };
