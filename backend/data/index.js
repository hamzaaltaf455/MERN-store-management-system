// Utility function to generate unique IDs
const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

// Users data (for authentication)
let users = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123', // In production, use hashed passwords
    role: 'admin',
    name: 'Admin User',
    email: 'admin@store.com'
  },
  {
    id: 2,
    username: 'manager',
    password: 'manager123',
    role: 'manager',
    name: 'Store Manager',
    email: 'manager@store.com'
  },
  {
    id: 3,
    username: 'cashier',
    password: 'cashier123',
    role: 'cashier',
    name: 'Cashier User',
    email: 'cashier@store.com'
  }
];

// Categories data
let categories = [
  {
    id: 1,
    name: 'Electronics',
    description: 'Electronic devices and accessories',
    createdAt: new Date('2024-01-01').toISOString()
  },
  {
    id: 2,
    name: 'Clothing',
    description: 'Apparel and fashion items',
    createdAt: new Date('2024-01-01').toISOString()
  },
  {
    id: 3,
    name: 'Food & Beverages',
    description: 'Food items and drinks',
    createdAt: new Date('2024-01-01').toISOString()
  },
  {
    id: 4,
    name: 'Home & Garden',
    description: 'Home improvement and garden supplies',
    createdAt: new Date('2024-01-01').toISOString()
  },
  {
    id: 5,
    name: 'Books',
    description: 'Books and reading materials',
    createdAt: new Date('2024-01-01').toISOString()
  }
];

// Products data
let products = [
  {
    id: 1,
    name: 'Wireless Mouse',
    sku: 'ELEC-001',
    categoryId: 1,
    price: 29.99,
    cost: 15.00,
    stock: 45,
    lowStockThreshold: 10,
    status: 'active',
    description: 'Ergonomic wireless mouse with USB receiver',
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: 2,
    name: 'Laptop Stand',
    sku: 'ELEC-002',
    categoryId: 1,
    price: 49.99,
    cost: 25.00,
    stock: 8,
    lowStockThreshold: 10,
    status: 'active',
    description: 'Adjustable aluminum laptop stand',
    createdAt: new Date('2024-01-16').toISOString()
  },
  {
    id: 3,
    name: 'USB-C Cable',
    sku: 'ELEC-003',
    categoryId: 1,
    price: 12.99,
    cost: 5.00,
    stock: 120,
    lowStockThreshold: 20,
    status: 'active',
    description: '6ft braided USB-C charging cable',
    createdAt: new Date('2024-01-17').toISOString()
  },
  {
    id: 4,
    name: 'T-Shirt (Medium)',
    sku: 'CLO-001',
    categoryId: 2,
    price: 19.99,
    cost: 8.00,
    stock: 55,
    lowStockThreshold: 15,
    status: 'active',
    description: '100% cotton crew neck t-shirt',
    createdAt: new Date('2024-01-18').toISOString()
  },
  {
    id: 5,
    name: 'Jeans (Size 32)',
    sku: 'CLO-002',
    categoryId: 2,
    price: 59.99,
    cost: 30.00,
    stock: 6,
    lowStockThreshold: 10,
    status: 'active',
    description: 'Classic fit denim jeans',
    createdAt: new Date('2024-01-19').toISOString()
  },
  {
    id: 6,
    name: 'Coffee Beans (1kg)',
    sku: 'FOOD-001',
    categoryId: 3,
    price: 24.99,
    cost: 12.00,
    stock: 85,
    lowStockThreshold: 20,
    status: 'active',
    description: 'Premium Arabica coffee beans',
    createdAt: new Date('2024-01-20').toISOString()
  },
  {
    id: 7,
    name: 'Organic Honey (500g)',
    sku: 'FOOD-002',
    categoryId: 3,
    price: 15.99,
    cost: 8.00,
    stock: 42,
    lowStockThreshold: 15,
    status: 'active',
    description: 'Pure organic wildflower honey',
    createdAt: new Date('2024-01-21').toISOString()
  },
  {
    id: 8,
    name: 'LED Desk Lamp',
    sku: 'HOME-001',
    categoryId: 4,
    price: 34.99,
    cost: 18.00,
    stock: 5,
    lowStockThreshold: 10,
    status: 'active',
    description: 'Adjustable LED desk lamp with USB port',
    createdAt: new Date('2024-01-22').toISOString()
  },
  {
    id: 9,
    name: 'Plant Pot Set',
    sku: 'HOME-002',
    categoryId: 4,
    price: 22.99,
    cost: 10.00,
    stock: 30,
    lowStockThreshold: 10,
    status: 'active',
    description: 'Set of 3 ceramic plant pots',
    createdAt: new Date('2024-01-23').toISOString()
  },
  {
    id: 10,
    name: 'Business Strategy Book',
    sku: 'BOOK-001',
    categoryId: 5,
    price: 27.99,
    cost: 14.00,
    stock: 18,
    lowStockThreshold: 5,
    status: 'active',
    description: 'Bestselling business strategy guide',
    createdAt: new Date('2024-01-24').toISOString()
  },
  {
    id: 11,
    name: 'Wireless Headphones',
    sku: 'ELEC-004',
    categoryId: 1,
    price: 89.99,
    cost: 45.00,
    stock: 0,
    lowStockThreshold: 5,
    status: 'inactive',
    description: 'Noise-cancelling wireless headphones',
    createdAt: new Date('2024-01-25').toISOString()
  },
  {
    id: 12,
    name: 'Hoodie (Large)',
    sku: 'CLO-003',
    categoryId: 2,
    price: 44.99,
    cost: 22.00,
    stock: 25,
    lowStockThreshold: 10,
    status: 'active',
    description: 'Comfortable fleece hoodie',
    createdAt: new Date('2024-01-26').toISOString()
  }
];

// Customers data
let customers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1-555-0101',
    address: '123 Main St, New York, NY 10001',
    totalSpent: 0,
    orderCount: 0,
    createdAt: new Date('2024-01-10').toISOString()
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1-555-0102',
    address: '456 Oak Ave, Los Angeles, CA 90001',
    totalSpent: 0,
    orderCount: 0,
    createdAt: new Date('2024-01-11').toISOString()
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '+1-555-0103',
    address: '789 Pine Rd, Chicago, IL 60601',
    totalSpent: 0,
    orderCount: 0,
    createdAt: new Date('2024-01-12').toISOString()
  },
  {
    id: 4,
    name: 'Alice Williams',
    email: 'alice@example.com',
    phone: '+1-555-0104',
    address: '321 Elm St, Houston, TX 77001',
    totalSpent: 0,
    orderCount: 0,
    createdAt: new Date('2024-01-13').toISOString()
  },
  {
    id: 5,
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    phone: '+1-555-0105',
    address: '654 Maple Dr, Phoenix, AZ 85001',
    totalSpent: 0,
    orderCount: 0,
    createdAt: new Date('2024-01-14').toISOString()
  }
];

// Orders data
let orders = [];

// Inventory transactions data
let inventoryTransactions = [];

// Settings data
let settings = {
  storeName: 'My Store',
  currency: 'USD',
  currencySymbol: '$',
  taxPercentage: 10,
  lowStockThreshold: 10
};

// Export getters and setters
module.exports = {
  generateId,
  
  // Users
  getUsers: () => users,
  getUser: (id) => users.find(u => u.id === id),
  getUserByUsername: (username) => users.find(u => u.username === username),
  
  // Categories
  getCategories: () => categories,
  getCategory: (id) => categories.find(c => c.id === id),
  addCategory: (category) => {
    categories.push(category);
    return category;
  },
  updateCategory: (id, updates) => {
    const index = categories.findIndex(c => c.id === id);
    if (index !== -1) {
      categories[index] = { ...categories[index], ...updates };
      return categories[index];
    }
    return null;
  },
  deleteCategory: (id) => {
    const index = categories.findIndex(c => c.id === id);
    if (index !== -1) {
      const deleted = categories[index];
      categories.splice(index, 1);
      return deleted;
    }
    return null;
  },
  
  // Products
  getProducts: () => products,
  getProduct: (id) => products.find(p => p.id === id),
  getProductBySku: (sku) => products.find(p => p.sku === sku),
  addProduct: (product) => {
    products.push(product);
    return product;
  },
  updateProduct: (id, updates) => {
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      return products[index];
    }
    return null;
  },
  deleteProduct: (id) => {
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      const deleted = products[index];
      products.splice(index, 1);
      return deleted;
    }
    return null;
  },
  
  // Customers
  getCustomers: () => customers,
  getCustomer: (id) => customers.find(c => c.id === id),
  getCustomerByEmail: (email) => customers.find(c => c.email === email),
  addCustomer: (customer) => {
    customers.push(customer);
    return customer;
  },
  updateCustomer: (id, updates) => {
    const index = customers.findIndex(c => c.id === id);
    if (index !== -1) {
      customers[index] = { ...customers[index], ...updates };
      return customers[index];
    }
    return null;
  },
  deleteCustomer: (id) => {
    const index = customers.findIndex(c => c.id === id);
    if (index !== -1) {
      const deleted = customers[index];
      customers.splice(index, 1);
      return deleted;
    }
    return null;
  },
  
  // Orders
  getOrders: () => orders,
  getOrder: (id) => orders.find(o => o.id === id),
  addOrder: (order) => {
    orders.unshift(order); // Add to beginning for recent first
    return order;
  },
  updateOrder: (id, updates) => {
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
      orders[index] = { ...orders[index], ...updates };
      return orders[index];
    }
    return null;
  },
  deleteOrder: (id) => {
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
      const deleted = orders[index];
      orders.splice(index, 1);
      return deleted;
    }
    return null;
  },
  
  // Inventory Transactions
  getInventoryTransactions: () => inventoryTransactions,
  getInventoryTransaction: (id) => inventoryTransactions.find(t => t.id === id),
  addInventoryTransaction: (transaction) => {
    inventoryTransactions.unshift(transaction);
    return transaction;
  },
  
  // Settings
  getSettings: () => settings,
  updateSettings: (updates) => {
    settings = { ...settings, ...updates };
    return settings;
  }
};
