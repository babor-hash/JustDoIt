import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(process.env.EXPO_PUBLIC_SOCKET_URL ?? 'https://ws.abalx.com', {
      transports: ['websocket'],
      autoConnect: false,
    });
  }
  return socket;
}

