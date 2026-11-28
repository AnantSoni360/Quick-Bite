import { io } from 'socket.io-client';

const SOCKET_SERVER_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      autoConnect: true,
    });

    socket.on('connect', () => {
      console.log('⚡ [QuickBite Socket] Connected to real-time broker:', socket.id);
    });

    socket.on('disconnect', (reason) => {
      console.log('🔌 [QuickBite Socket] Disconnected:', reason);
    });

    socket.on('connect_error', (err) => {
      console.warn('⚠️ [QuickBite Socket] Connection attempt notice:', err.message);
    });
  }

  return socket;
};

export const joinOrderRoom = (orderId) => {
  const s = getSocket();
  if (s && s.connected) {
    s.emit('join_order_room', orderId);
  }
};

export const emitStatusStep = (orderId, newStatus) => {
  const s = getSocket();
  if (s) {
    s.emit('step_order_status', { orderId, status: newStatus });
  }
};
