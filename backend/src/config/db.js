const mongoose = require('mongoose');
const logger = require('./logger');

// Disable long buffering when MongoDB is offline
mongoose.set('bufferCommands', false);

let isConnected = false;

const connectDB = async (retryCount = 5, delay = 3000) => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/quickbite';

  for (let i = 0; i < retryCount; i++) {
    try {
      logger.info(`Attempting MongoDB connection (attempt ${i + 1}/${retryCount})...`);
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      isConnected = true;
      logger.info('MongoDB connected successfully.', { uri: uri.split('@').pop() });
      return true;
    } catch (err) {
      logger.warn(`MongoDB connection attempt ${i + 1} failed: ${err.message}`);
      if (i < retryCount - 1) {
        await new Promise((res) => setTimeout(res, delay));
      }
    }
  }

  logger.error('Failed to establish MongoDB connection after maximum retries. Operating in degraded/in-memory mode.');
  isConnected = false;
  return false;
};

const getDBStatus = () => ({
  connected: mongoose.connection.readyState === 1,
  readyState: mongoose.connection.readyState,
});

module.exports = { connectDB, getDBStatus };
