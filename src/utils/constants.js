// User roles
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  CASHIER: 'cashier'
}

// Order status
export const ORDER_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
}

// Product status
export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive'
}

// Inventory transaction types
export const TRANSACTION_TYPES = {
  STOCK_IN: 'stock_in',
  STOCK_OUT: 'stock_out',
  SALE: 'sale',
  ADJUSTMENT: 'adjustment'
}

// localStorage keys
export const STORAGE_KEYS = {
  AUTH_USER: 'store_auth_user',
  PRODUCTS: 'store_products',
  CATEGORIES: 'store_categories',
  ORDERS: 'store_orders',
  CUSTOMERS: 'store_customers',
  INVENTORY: 'store_inventory',
  SETTINGS: 'store_settings'
}

// Date formats
export const DATE_FORMATS = {
  FULL: 'MMM dd, yyyy HH:mm',
  DATE_ONLY: 'MMM dd, yyyy',
  TIME_ONLY: 'HH:mm'
}

// Default settings
export const DEFAULT_SETTINGS = {
  storeName: 'My Store',
  currency: 'USD',
  currencySymbol: '$',
  taxPercentage: 10,
  lowStockThreshold: 10
}

// Status badges
export const STATUS_COLORS = {
  active: 'success',
  inactive: 'danger',
  pending: 'warning',
  completed: 'success',
  cancelled: 'danger'
}

// Role permissions
export const PERMISSIONS = {
  [ROLES.ADMIN]: ['all'],
  [ROLES.MANAGER]: ['products', 'inventory', 'orders', 'customers', 'reports'],
  [ROLES.CASHIER]: ['orders', 'customers']
}
