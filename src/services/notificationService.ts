import { Server } from 'socket.io';
import { Logger } from '../utils/logger';

const io = new Server();

export class NotificationService {
  static async sendNotification(userId: number, message: string) {
    try {
      io.to(`user_${userId}`).emit('notification', { message });
    } catch (error) {
      Logger.error('Error sending notification', error);
      throw new Error('Error sending notification');
    }
  }

  static setupSocketServer(server: any) {
    io.attach(server);
    io.on('connection', (socket) => {
      const userId = socket.handshake.query.userId;
      socket.join(`user_${userId}`);
      socket.on('disconnect', () => {
        socket.leave(`user_${userId}`);
      });
    });
  }
}