require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const { connectDatabase, configureCloudinary, configureSocket } = require('./config');

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase().catch((error) => {
    console.error('Database connection failed:', error.message);
  });

  configureCloudinary();

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_ORIGIN || '*',
      credentials: true,
    },
  });

  configureSocket(io);

  server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });

  return { server, io };
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
