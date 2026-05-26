function configureSocket(io) {
  io.on('connection', (socket) => {
    socket.on('ping', () => socket.emit('pong'));
  });

  return io;
}

module.exports = { configureSocket };
