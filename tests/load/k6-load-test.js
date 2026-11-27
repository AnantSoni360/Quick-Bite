import http from 'k6/http';
import { check, sleep, group } from 'k6';

// ==============================================================================
// QuickBite Production Load & Stress Test Suite (k6)
// Simulates Lunch and Dinner Traffic Surges
// ==============================================================================

export const options = {
  stages: [
    { duration: '30s', target: 20 },  // Warm-up ramp: 20 concurrent users
    { duration: '1m', target: 50 },   // Peak rush hour: 50 concurrent users
    { duration: '30s', target: 100 }, // Stress test spike: 100 concurrent users
    { duration: '30s', target: 0 },   // Cool-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // 95% of requests must complete below 1s
    http_req_failed: ['rate<0.02'],    // Error rate must stay below 2%
  },
};

const BASE_URL = __ENV.TARGET_URL || 'http://localhost:5000';

export default function () {
  group('1. Storefront Discovery & Healthcheck', () => {
    // Health probe
    const resHealth = http.get(`${BASE_URL}/health`);
    check(resHealth, {
      'health is 200': (r) => r.status === 200,
      'service is UP': (r) => r.json('status') === 'UP',
    });

    // Root API
    const resRoot = http.get(`${BASE_URL}/api`);
    check(resRoot, { 'root API is 200': (r) => r.status === 200 });

    sleep(1);
  });

  group('2. Restaurant Catalog Browsing', () => {
    // Restaurants listing
    const resRest = http.get(`${BASE_URL}/api/restaurants`);
    check(resRest, {
      'restaurants loaded': (r) => r.status === 200,
    });

    // Foods listing
    const resFoods = http.get(`${BASE_URL}/api/foods`);
    check(resFoods, {
      'foods loaded': (r) => r.status === 200,
    });

    sleep(1);
  });

  group('3. Coupon Validation & Checkout Flow', () => {
    // Validate promo coupon
    const couponPayload = JSON.stringify({
      code: 'WELCOME50',
      subtotal: 450,
    });

    const couponParams = {
      headers: { 'Content-Type': 'application/json' },
    };

    const resCoupon = http.post(`${BASE_URL}/api/coupons/validate`, couponPayload, couponParams);
    check(resCoupon, {
      'coupon validated': (r) => r.status === 200,
    });

    // Place simulated order
    const orderPayload = JSON.stringify({
      restaurantId: 'rest_1',
      restaurantName: 'Spice Symphony Kitchen',
      customerName: 'LoadTest Virtual User',
      customerPhone: '+91 99999 88888',
      items: [
        {
          foodId: 'food_1',
          name: 'Special Dum Hyderabadi Mutton Biryani',
          price: 380,
          quantity: 1,
        },
      ],
      deliveryAddress: {
        street: 'Performance Lab Station 4',
        area: 'Sector 48',
        city: 'Gurugram',
        pincode: '122018',
      },
      couponCode: 'WELCOME50',
      paymentMethod: 'cod',
    });

    const resOrder = http.post(`${BASE_URL}/api/orders`, orderPayload, couponParams);
    check(resOrder, {
      'order placed or accepted': (r) => r.status === 201 || r.status === 200,
    });

    sleep(2);
  });
}
