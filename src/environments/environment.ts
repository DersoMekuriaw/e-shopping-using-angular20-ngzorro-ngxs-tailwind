// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8082/api/v1',
  appName: 'E-Commerce Platform',
  appVersion: '1.0.0',
  
  // Portal Settings
  portal: {
    enableReviews: true,
    enableWishlist: true,
    enableSocialLogin: true,
    enableRealTimeUpdates: false
  },
  
  // Back-office Settings
  backOffice: {
    enableAnalytics: true,
    enableExport: true,
    enableBulkActions: true
  },
  
  // Cache Settings
  cache: {
    products: 5, // minutes
    categories: 30, // minutes
    userProfile: 10, // minutes
    orders: 5 // minutes
  },
  
  // Pagination
  pagination: {
    portalPageSize: 12,
    adminPageSize: 25,
    pageSizes: [12, 24, 48, 96]
  },
  
  // Tax & Shipping
  taxRate: 0.08,
  freeShippingThreshold: 50,
  
  // Feature Flags
  features: {
    enableMultiVendor: false,
    enableSubscription: false,
    enableAuction: false
  }
};