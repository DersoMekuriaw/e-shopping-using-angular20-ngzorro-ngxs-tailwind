// src/app/core/utils/constants.ts
export const APP_CONFIG = {
  APP_NAME: 'E-Commerce Platform',
  VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@ecommerce.com',
  SUPPORT_PHONE: '+1 (555) 123-4567',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    PROFILE: '/auth/profile'
  },
  PRODUCTS: {
    BASE: '/products',
    SEARCH: '/products/search',
    CATEGORIES: '/products/categories',
    FEATURED: '/products/featured'
  },
  CART: {
    BASE: '/cart',
    ADD: '/cart/items',
    UPDATE: '/cart/items',
    CLEAR: '/cart/clear'
  },
  ORDERS: {
    BASE: '/orders',
    CREATE: '/orders',
    HISTORY: '/orders/history',
    TRACK: '/orders/track'
  },
  CHECKOUT: {
    BASE: '/checkout',
    SHIPPING_METHODS: '/checkout/shipping-methods',
    PAYMENT_METHODS: '/checkout/payment-methods'
  }
};

export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user_data',
  CART_ID: 'cart_id',
  THEME: 'theme_preference'
};

export const ORDER_STATUS = {
  PENDING: { value: 'PENDING', label: 'Pending', color: 'yellow' },
  PROCESSING: { value: 'PROCESSING', label: 'Processing', color: 'blue' },
  SHIPPED: { value: 'SHIPPED', label: 'Shipped', color: 'indigo' },
  DELIVERED: { value: 'DELIVERED', label: 'Delivered', color: 'green' },
  CANCELLED: { value: 'CANCELLED', label: 'Cancelled', color: 'red' },
  REFUNDED: { value: 'REFUNDED', label: 'Refunded', color: 'purple' }
};

export const PAYMENT_METHODS = [
  { value: 'CREDIT_CARD', label: 'Credit Card', icon: 'credit-card' },
  { value: 'DEBIT_CARD', label: 'Debit Card', icon: 'credit-card' },
  { value: 'PAYPAL', label: 'PayPal', icon: 'pay-circle' },
  { value: 'STRIPE', label: 'Stripe', icon: 'credit-card' },
  { value: 'COD', label: 'Cash on Delivery', icon: 'dollar' }
];

export const SHIPPING_METHODS = [
  { value: 'STANDARD', label: 'Standard Shipping', price: 5.99, days: '5-7 business days' },
  { value: 'EXPRESS', label: 'Express Shipping', price: 12.99, days: '2-3 business days' },
  { value: 'OVERNIGHT', label: 'Overnight Shipping', price: 24.99, days: '1 business day' }
];