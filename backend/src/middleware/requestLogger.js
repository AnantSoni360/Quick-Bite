const logger = require('../config/logger');
const { httpRequestsTotal, httpRequestDurationSeconds } = require('../metrics/metrics');

const requestLogger = (req, res, next) => {
  const start = process.hrtime();
  const requestId = req.headers['x-request-id'] || `req-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const durationInSeconds = diff[0] + diff[1] / 1e9;
    const durationInMs = Math.round(durationInSeconds * 1000);

    const route = req.route ? req.route.path : req.baseUrl + (req.path || '');
    const cleanRoute = route || req.path || 'unknown';

    // Track Prometheus metrics (avoid tracking /metrics and /health to keep metrics clean)
    if (!req.path.startsWith('/metrics') && !req.path.startsWith('/health')) {
      httpRequestsTotal.inc({
        method: req.method,
        route: cleanRoute,
        status_code: res.statusCode.toString(),
      });

      httpRequestDurationSeconds.observe(
        {
          method: req.method,
          route: cleanRoute,
          status_code: res.statusCode.toString(),
        },
        durationInSeconds
      );

      // Structured logging for ELK
      logger.info('HTTP Request Processed', {
        requestId,
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        durationMs: durationInMs,
        ip: req.ip || req.connection.remoteAddress,
        userAgent: req.get('user-agent'),
      });
    }
  });

  next();
};

module.exports = requestLogger;
