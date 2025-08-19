import { Request, Response, NextFunction } from 'express';
import { Server } from 'socket.io';
import { logError } from '../utils/logger';

let io: Server;

export const initNotificationService = (server: any) => {
  io = new Server(server, {
    cors: {
      origin: '*',
    },
  });
  io.on('connection', (socket) => {
    console.log('New client connected');

    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });
};

export const sendNotification = (userId: number, message: string) => {
  try {
    io.to(userId.toString()).emit('notification', message);
  } catch (error) {
    logError(error);
  }
};