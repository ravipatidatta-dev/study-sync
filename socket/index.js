import { isValidChatMessage, isValidStroke } from './validation.js';

export function registerStudySockets(io) {
  io.on('connection', socket => {
    socket.on('room:join', ({ roomId } = {}) => {
      if (typeof roomId !== 'string' || !/^[a-zA-Z0-9-]{2,48}$/.test(roomId)) return;
      for (const room of socket.rooms) if (room !== socket.id) socket.leave(room);
      socket.join(roomId);
      socket.to(roomId).emit('room:member-joined', { id: socket.id, name: 'A study partner' });
    });
    socket.on('chat:message', payload => {
      if (!isValidChatMessage(payload)) return;
      const roomId = [...socket.rooms].find(room => room !== socket.id);
      if (!roomId) return;
      io.to(roomId).emit('chat:message', { id: crypto.randomUUID(), text: payload.text.trim(), author: String(payload.author || 'Student').slice(0, 32), at: new Date().toISOString() });
    });
    socket.on('whiteboard:stroke', payload => {
      if (!isValidStroke(payload)) return;
      const roomId = [...socket.rooms].find(room => room !== socket.id);
      if (roomId) socket.to(roomId).emit('whiteboard:stroke', payload);
    });
    socket.on('whiteboard:clear', () => {
      const roomId = [...socket.rooms].find(room => room !== socket.id);
      if (roomId) socket.to(roomId).emit('whiteboard:clear');
    });
  });
}
