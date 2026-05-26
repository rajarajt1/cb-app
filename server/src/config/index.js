const { connectDatabase } = require('./database');
const { cloudinary, configureCloudinary } = require('./cloudinary');
const { configureSocket } = require('./socket');

module.exports = {
  connectDatabase,
  cloudinary,
  configureCloudinary,
  configureSocket,
};
