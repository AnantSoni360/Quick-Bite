require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const { Server } = require('socket.io');

const logger = require('./config/logger');
const { connectDB, getDBStatus } = require('./config/db');
const { register, databaseConnectionStatus } = require('./metrics/metrics');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PATCH'],
  },
});

// App configuration & Security Middlewares
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Attach Socket.IO to requests for order events
app.use((req, res, next) => {
  req.io = io;
  next();
});

// ==========================================
// KUBERNETES PROBES & PROMETHEUS METRICS
// ==========================================

// 1. Kubernetes Liveness Probe
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    service: 'quickbite-backend',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// 2. Kubernetes Readiness Probe
app.get('/ready', (req, res) => {
  const dbStatus = getDBStatus();
  databaseConnectionStatus.set(dbStatus.connected ? 1 : 0);

  if (dbStatus.connected || process.env.NODE_ENV === 'development') {
    return res.status(200).json({
      status: 'READY',
      database: dbStatus.connected ? 'connected' : 'standalone-dev-mode',
      timestamp: new Date().toISOString(),
    });
  }

  return res.status(503).json({
    status: 'NOT_READY',
    database: 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// 3. Prometheus Metrics Scraping Endpoint
app.get('/metrics', async (req, res) => {
  try {
    const dbStatus = getDBStatus();
    databaseConnectionStatus.set(dbStatus.connected ? 1 : 0);

    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    logger.error('Error generating Prometheus metrics', { error: err.message });
    res.status(500).end(err.message);
  }
});

// ==========================================
// API ROOT & STATUS
// ==========================================
app.get('/api', (req, res) => {
  res.status(200).json({
    name: 'QuickBite Food Delivery API',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    status: 'operational',
    docs: '/api/docs',
    endpoints: {
      health: '/health',
      ready: '/ready',
      metrics: '/metrics',
      auth: '/api/auth',
      restaurants: '/api/restaurants',
      foods: '/api/foods',
      orders: '/api/orders',
      coupons: '/api/coupons',
    },
  });
});

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

// Swagger API Documentation endpoint
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
const authRoutes = require('./routes/authRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const foodRoutes = require('./routes/foodRoutes');
const orderRoutes = require('./routes/orderRoutes');
const couponRoutes = require('./routes/couponRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);

// Fallback 404 handler for API routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.method} ${req.originalUrl}' not found on QuickBite server`,
  });
});

// Centralized error handling middleware
app.use(errorHandler);

// Socket.IO Connection Handler
io.on('connection', (socket) => {
  logger.info(`Socket client connected: ${socket.id}`);

  socket.on('join_order_room', (orderId) => {
    socket.join(`order_${orderId}`);
    logger.info(`Socket ${socket.id} joined order room: order_${orderId}`);
  });

  socket.on('step_order_status', async ({ orderId, status }) => {
    try {
      const Order = require('./models/Order');
      const mongoose = require('mongoose');
      let order = null;
      if (mongoose.Types.ObjectId.isValid(orderId)) {
        order = await Order.findById(orderId);
      }
      if (!order) {
        order = await Order.findOne({ orderNumber: orderId });
      }
      if (order) {
        order.status = status;
        order.statusHistory.push({
          status,
          timestamp: new Date(),
          note: `Real-time socket update to ${status}`,
        });
        if (status === 'Delivered' && order.paymentMethod === 'cod') {
          order.paymentStatus = 'completed';
        }
        await order.save();
        const payload = {
          orderId: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
          statusHistory: order.statusHistory,
          timestamp: new Date(),
        };
        io.to(`order_${order._id}`).emit('order_status_updated', payload);
        io.to(`order_${order.orderNumber}`).emit('order_status_updated', payload);
        io.emit('order_status_updated', payload);
        io.emit('admin_order_updated', order);
      }
    } catch (err) {
      logger.error('Socket step_order_status error:', err);
    }
  });

  socket.on('disconnect', () => {
    logger.info(`Socket client disconnected: ${socket.id}`);
  });
});

// Server Initialization
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Attempt DB connection in background
  connectDB().catch((err) => {
    logger.warn('Non-blocking MongoDB start: running backend in standalone mode');
  });

  server.listen(PORT, () => {
    logger.info(`🚀 QuickBite Server operational on port ${PORT}`, {
      port: PORT,
      env: process.env.NODE_ENV || 'development',
      metricsUrl: `http://localhost:${PORT}/metrics`,
      healthUrl: `http://localhost:${PORT}/health`,
    });
  });
};

// Graceful Termination Handlers for Kubernetes Pod Eviction
const handleShutdown = (signal) => {
  logger.info(`Received ${signal}. Initiating graceful termination sequence...`);
  server.close(() => {
    logger.info('HTTP server closed. Exiting process safely.');
    process.exit(0);
  });

  // Force shutdown after 10s timeout
  setTimeout(() => {
    logger.error('Forceful shutdown triggered after timeout.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));

if (require.main === module) {
  startServer();
}

module.exports = { app, server };
