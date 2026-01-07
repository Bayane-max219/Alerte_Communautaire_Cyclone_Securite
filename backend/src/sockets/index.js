const { Server } = require('socket.io');

let io;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN || '*'
    }
  });

  io.on('connection', socket => {
    console.log('Client connected', socket.id);

    socket.on('join_zone', zoneId => {
      socket.join(`zone_${zoneId}`);
    });

    socket.on('leave_zone', zoneId => {
      socket.leave(`zone_${zoneId}`);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected', socket.id);
    });
  });
}

function emitAlertToZone(zoneId, event, payload) {
  if (!io) return;
  io.to(`zone_${zoneId}`).emit(event, payload);
}

module.exports = {
  initSocket,
  emitAlertToZone
};
