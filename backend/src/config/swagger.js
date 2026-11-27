const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'QuickBite Cloud-Native Food Ordering & Delivery API',
    version: '1.0.0',
    description:
      'Production-grade RESTful API specification for QuickBite. Demonstrates microservice request handling, independent server price validation, event-driven socket dispatch, and Prometheus telemetry exposition.',
    contact: {
      name: 'QuickBite DevOps Capstone Team',
      email: 'devops@quickbite.io',
    },
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Local Containerized / Development Environment',
    },
    {
      url: 'http://quickbite.local',
      description: 'Kubernetes Ingress Gateway',
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  paths: {
    '/health': {
      get: {
        summary: 'Kubernetes Liveness Probe',
        description: 'Returns service health and container uptime. Used by Kubernetes to restart dead pods.',
        responses: {
          200: {
            description: 'Container is live and responsive.',
          },
        },
      },
    },
    '/ready': {
      get: {
        summary: 'Kubernetes Readiness Probe',
        description: 'Validates database and dependent resource availability before routing traffic.',
        responses: {
          200: { description: 'Pod is ready to serve traffic.' },
          503: { description: 'Database disconnected. Pod unready.' },
        },
      },
    },
    '/metrics': {
      get: {
        summary: 'Prometheus Application Metrics',
        description: 'Exposes HTTP throughput, response latency histograms, orders count, and database status.',
        responses: {
          200: { description: 'Prometheus text format metrics stream.' },
        },
      },
    },
    '/api/auth/register': {
      post: {
        summary: 'Register Customer Account',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: { type: 'string', example: 'Anurag Pandey' },
                  email: { type: 'string', example: 'anurag@quickbite.io' },
                  password: { type: 'string', example: 'customerpassword123' },
                  phone: { type: 'string', example: '+91 98765 43210' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'User successfully registered with JWT token.' },
          400: { description: 'Validation error or duplicate email.' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        summary: 'Customer or Admin Login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'admin@quickbite.io' },
                  password: { type: 'string', example: 'adminpassword123' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Authentication successful. Returns token and user role.' },
          401: { description: 'Invalid credentials.' },
        },
      },
    },
    '/api/restaurants': {
      get: {
        summary: 'Discover Restaurants',
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'cuisine', in: 'query', schema: { type: 'string' } },
          { name: 'isVeg', in: 'query', schema: { type: 'boolean' } },
          { name: 'sort', in: 'query', schema: { type: 'string', enum: ['rating', 'deliveryTime', 'priceAsc', 'priceDesc'] } },
        ],
        responses: {
          200: { description: 'List of matching partner restaurants.' },
        },
      },
    },
    '/api/restaurants/{id}': {
      get: {
        summary: 'Get Restaurant Menu & Details',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Restaurant profile and full menu dishes list.' },
          404: { description: 'Restaurant not found.' },
        },
      },
    },
    '/api/foods': {
      get: {
        summary: 'Search & Filter Menu Dishes',
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'category', in: 'query', schema: { type: 'string' } },
          { name: 'isVeg', in: 'query', schema: { type: 'boolean' } },
        ],
        responses: {
          200: { description: 'Catalog of culinary items.' },
        },
      },
    },
    '/api/orders': {
      post: {
        summary: 'Place Food Order',
        description: 'Server independently recalculates total from authoritative DB item prices. Validates promo codes.',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['restaurantId', 'items', 'deliveryAddress', 'customerPhone'],
                properties: {
                  restaurantId: { type: 'string', example: 'rest_1' },
                  items: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        foodId: { type: 'string' },
                        quantity: { type: 'number', example: 1 },
                      },
                    },
                  },
                  deliveryAddress: {
                    type: 'object',
                    properties: {
                      street: { type: 'string', example: 'Flat 402, Palm Grove' },
                      city: { type: 'string', example: 'Gurugram' },
                      pincode: { type: 'string', example: '122018' },
                    },
                  },
                  customerPhone: { type: 'string', example: '+91 98765 43210' },
                  couponCode: { type: 'string', example: 'WELCOME50' },
                  paymentMethod: { type: 'string', enum: ['cod', 'online_mock'], example: 'cod' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Order created with tracking ID.' },
          400: { description: 'Validation failure.' },
        },
      },
    },
    '/api/coupons/validate': {
      post: {
        summary: 'Validate Coupon Code',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['code', 'subtotal'],
                properties: {
                  code: { type: 'string', example: 'WELCOME50' },
                  subtotal: { type: 'number', example: 350 },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Coupon valid. Returns discount value.' },
          400: { description: 'Invalid code or min threshold not met.' },
        },
      },
    },
    '/api/admin/dashboard': {
      get: {
        summary: 'Admin Dashboard Analytics',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'Aggregated revenue, orders, customer counts, and 7-day sales trends.' },
          403: { description: 'Admin privileges required.' },
        },
      },
    },
  },
};

module.exports = swaggerDefinition;
