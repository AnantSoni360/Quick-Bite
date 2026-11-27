const client = require('prom-client');

// Create a Registry which registers the metrics
const register = new client.Registry();

// Add default recommended metrics (node process CPU, memory, event loop lag, etc.)
client.collectDefaultMetrics({
  app: 'quickbite-backend',
  prefix: 'node_',
  timeout: 10000,
  register,
});

// 1. http_requests_total (Counter)
const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total count of HTTP requests processed by QuickBite backend',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
});

// 2. http_request_duration_seconds (Histogram)
const httpRequestDurationSeconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Histogram of HTTP request response times in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
  registers: [register],
});

// 3. orders_placed_total (Counter)
const ordersPlacedTotal = new client.Counter({
  name: 'orders_placed_total',
  help: 'Total number of successfully placed food orders',
  labelNames: ['restaurant_id', 'payment_method'],
  registers: [register],
});

// 4. order_failures_total (Counter)
const orderFailuresTotal = new client.Counter({
  name: 'order_failures_total',
  help: 'Total number of food order processing failures',
  labelNames: ['reason'],
  registers: [register],
});

// 5. active_users (Gauge)
const activeUsersGauge = new client.Gauge({
  name: 'active_users',
  help: 'Current number of active authenticated or browsing users',
  registers: [register],
});

// 6. database_connection_status (Gauge: 1=connected, 0=disconnected)
const databaseConnectionStatus = new client.Gauge({
  name: 'database_connection_status',
  help: 'MongoDB connection state (1 for connected, 0 for disconnected)',
  registers: [register],
});

module.exports = {
  register,
  httpRequestsTotal,
  httpRequestDurationSeconds,
  ordersPlacedTotal,
  orderFailuresTotal,
  activeUsersGauge,
  databaseConnectionStatus,
};
