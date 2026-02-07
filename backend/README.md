# Store Management System - Backend API

A RESTful API built with Node.js and Express for managing store operations including products, categories, customers, orders, and inventory.

## Features

- ✅ Complete CRUD operations for all entities
- ✅ RESTful API design principles
- ✅ Proper HTTP status codes and error handling
- ✅ Runtime data modifications (no database required)
- ✅ Input validation and edge case handling
- ✅ CORS enabled for frontend integration
- ✅ Clean, readable, and maintainable code

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Data Storage**: In-memory (hardcoded arrays/objects)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

## Running the Server

### Production Mode
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

The server will start on **http://localhost:5000**

## API Documentation

### Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "admin",
    "role": "admin",
    "name": "Admin User",
    "email": "admin@store.com"
  }
}
```

**Available Users:**
- Username: `admin`, Password: `admin123`, Role: `admin`
- Username: `manager`, Password: `manager123`, Role: `manager`
- Username: `cashier`, Password: `cashier123`, Role: `cashier`

**Error Responses:**
- `400 Bad Request`: Missing username or password
- `401 Unauthorized`: Invalid credentials

### Logout
```http
POST /api/auth/logout
```

**Response (200 OK):**
```json
{
  "message": "Logout successful"
}
```

---

## Product Endpoints

### Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `status` (optional): Filter by status (`active` or `inactive`)
- `categoryId` (optional): Filter by category ID
- `lowStock` (optional): Set to `true` to get low stock products only

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Wireless Mouse",
    "sku": "ELEC-001",
    "categoryId": 1,
    "price": 29.99,
    "cost": 15.00,
    "stock": 45,
    "lowStockThreshold": 10,
    "status": "active",
    "description": "Ergonomic wireless mouse with USB receiver",
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
]
```

### Get Product by ID
```http
GET /api/products/:id
```

**Response (200 OK):** Single product object

**Error Responses:**
- `404 Not Found`: Product doesn't exist

### Create Product
```http
POST /api/products
```

**Request Body:**
```json
{
  "name": "New Product",
  "sku": "SKU-001",
  "categoryId": 1,
  "price": 99.99,
  "cost": 50.00,
  "stock": 100,
  "lowStockThreshold": 10,
  "status": "active",
  "description": "Product description"
}
```

**Required Fields:** `name`, `sku`, `categoryId`, `price`, `cost`, `stock`

**Response (201 Created):** Created product object

**Error Responses:**
- `400 Bad Request`: Missing required fields or invalid values
- `409 Conflict`: SKU already exists

### Update Product
```http
PUT /api/products/:id
```

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Name",
  "price": 89.99,
  "stock": 150,
  "status": "inactive"
}
```

**Response (200 OK):** Updated product object

**Error Responses:**
- `404 Not Found`: Product doesn't exist
- `400 Bad Request`: Invalid values
- `409 Conflict`: SKU already exists (if updating SKU)

### Update Product Stock
```http
PATCH /api/products/:id/stock
```

**Request Body:**
```json
{
  "quantity": 10
}
```
*Note: Use positive values to add stock, negative to subtract*

**Response (200 OK):** Updated product object

### Delete Product
```http
DELETE /api/products/:id
```

**Response (200 OK):**
```json
{
  "message": "Product deleted successfully",
  "deletedProduct": { ... }
}
```

**Error Responses:**
- `404 Not Found`: Product doesn't exist

---

## Category Endpoints

### Get All Categories
```http
GET /api/categories
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Electronics",
    "description": "Electronic devices and accessories",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Get Category by ID
```http
GET /api/categories/:id
```

**Response (200 OK):** Single category object

### Create Category
```http
POST /api/categories
```

**Request Body:**
```json
{
  "name": "New Category",
  "description": "Category description"
}
```

**Required Fields:** `name`

**Response (201 Created):** Created category object

**Error Responses:**
- `400 Bad Request`: Missing name
- `409 Conflict`: Category name already exists

### Update Category
```http
PUT /api/categories/:id
```

**Request Body:**
```json
{
  "name": "Updated Category",
  "description": "Updated description"
}
```

**Response (200 OK):** Updated category object

### Delete Category
```http
DELETE /api/categories/:id
```

**Response (200 OK):**
```json
{
  "message": "Category deleted successfully",
  "deletedCategory": { ... }
}
```

**Error Responses:**
- `404 Not Found`: Category doesn't exist
- `400 Bad Request`: Category has products associated with it

---

## Customer Endpoints

### Get All Customers
```http
GET /api/customers
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-0101",
    "address": "123 Main St, New York, NY 10001",
    "totalSpent": 0,
    "orderCount": 0,
    "createdAt": "2024-01-10T00:00:00.000Z"
  }
]
```

### Get Customer by ID
```http
GET /api/customers/:id
```

**Response (200 OK):** Single customer object

### Create Customer
```http
POST /api/customers
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1-555-0199",
  "address": "456 Oak St, City, State 12345"
}
```

**Required Fields:** `name`, `email`

**Response (201 Created):** Created customer object

**Error Responses:**
- `400 Bad Request`: Missing required fields or invalid email
- `409 Conflict`: Email already exists

### Update Customer
```http
PUT /api/customers/:id
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "phone": "+1-555-9999",
  "address": "New address"
}
```

**Response (200 OK):** Updated customer object

### Update Customer Stats
```http
PATCH /api/customers/:id/stats
```

**Request Body:**
```json
{
  "orderTotal": 150.50
}
```

*This endpoint is typically used internally after creating an order*

**Response (200 OK):** Updated customer object

### Delete Customer
```http
DELETE /api/customers/:id
```

**Response (200 OK):**
```json
{
  "message": "Customer deleted successfully",
  "deletedCustomer": { ... }
}
```

**Error Responses:**
- `404 Not Found`: Customer doesn't exist
- `400 Bad Request`: Customer has associated orders

---

## Order Endpoints

### Get All Orders
```http
GET /api/orders
```

**Query Parameters:**
- `status` (optional): Filter by status (`pending`, `completed`, `cancelled`)
- `customerId` (optional): Filter by customer ID
- `startDate` (optional): Filter orders after this date (ISO format)
- `endDate` (optional): Filter orders before this date (ISO format)

**Response (200 OK):**
```json
[
  {
    "id": "abc123xyz",
    "customerId": 1,
    "items": [
      {
        "productId": 1,
        "name": "Wireless Mouse",
        "price": 29.99,
        "quantity": 2
      }
    ],
    "subtotal": 59.98,
    "tax": 6.00,
    "total": 65.98,
    "status": "completed",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

### Get Today's Orders
```http
GET /api/orders/today
```

**Response (200 OK):** Array of today's orders

### Get Order by ID
```http
GET /api/orders/:id
```

**Response (200 OK):** Single order object

### Create Order
```http
POST /api/orders
```

**Request Body:**
```json
{
  "customerId": 1,
  "items": [
    {
      "productId": 1,
      "name": "Wireless Mouse",
      "price": 29.99,
      "quantity": 2
    }
  ],
  "subtotal": 59.98,
  "tax": 6.00,
  "total": 65.98
}
```

**Required Fields:** `items` (array), `subtotal`, `tax`, `total`
**Optional Fields:** `customerId`

**Response (201 Created):** Created order object

**Error Responses:**
- `400 Bad Request`: Missing required fields, invalid items, or insufficient stock

### Update Order
```http
PUT /api/orders/:id
```

**Request Body:**
```json
{
  "status": "cancelled"
}
```

**Allowed status values:** `pending`, `completed`, `cancelled`

**Response (200 OK):** Updated order object

### Cancel Order
```http
PATCH /api/orders/:id/cancel
```

**Response (200 OK):** Updated order object

**Error Responses:**
- `404 Not Found`: Order doesn't exist
- `400 Bad Request`: Order already cancelled

### Delete Order
```http
DELETE /api/orders/:id
```

**Response (200 OK):**
```json
{
  "message": "Order deleted successfully",
  "deletedOrder": { ... }
}
```

---

## Inventory Endpoints

### Get All Inventory Transactions
```http
GET /api/inventory/transactions
```

**Query Parameters:**
- `productId` (optional): Filter by product ID
- `type` (optional): Filter by transaction type

**Response (200 OK):**
```json
[
  {
    "id": "xyz789abc",
    "productId": 1,
    "type": "stock_in",
    "quantity": 50,
    "notes": "Restocking from supplier",
    "orderId": null,
    "createdAt": "2024-01-15T14:20:00.000Z"
  }
]
```

**Transaction Types:**
- `stock_in`: Inventory addition
- `stock_out`: Inventory removal
- `sale`: Sale transaction
- `adjustment`: Stock adjustment

### Add Inventory Transaction
```http
POST /api/inventory/transactions
```

**Request Body:**
```json
{
  "productId": 1,
  "type": "stock_in",
  "quantity": 50,
  "notes": "Restocking",
  "orderId": null
}
```

**Required Fields:** `productId`, `type`, `quantity`

**Response (201 Created):** Created transaction object

### Stock In (Convenience Endpoint)
```http
POST /api/inventory/stock-in
```

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 50,
  "notes": "Restocking from supplier"
}
```

**Response (201 Created):** Created transaction object

### Stock Out (Convenience Endpoint)
```http
POST /api/inventory/stock-out
```

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 10,
  "notes": "Damaged items removed"
}
```

**Response (201 Created):** Created transaction object

### Record Sale (Convenience Endpoint)
```http
POST /api/inventory/sale
```

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2,
  "orderId": "abc123xyz"
}
```

**Response (201 Created):** Created transaction object

---

## Settings Endpoints

### Get Settings
```http
GET /api/settings
```

**Response (200 OK):**
```json
{
  "storeName": "My Store",
  "currency": "USD",
  "currencySymbol": "$",
  "taxPercentage": 10,
  "lowStockThreshold": 10
}
```

### Update Settings
```http
PUT /api/settings
```

**Request Body:**
```json
{
  "storeName": "Updated Store Name",
  "taxPercentage": 15,
  "lowStockThreshold": 5
}
```

**Response (200 OK):** Updated settings object

**Error Responses:**
- `400 Bad Request`: Invalid values (e.g., tax percentage not between 0-100)

---

## Health Check

### Health Check
```http
GET /api/health
```

**Response (200 OK):**
```json
{
  "status": "OK",
  "message": "Store Management API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error Type",
  "message": "Detailed error message"
}
```

### Common HTTP Status Codes

- `200 OK`: Successful GET, PUT, PATCH requests
- `201 Created`: Successful POST requests
- `400 Bad Request`: Invalid request data or validation errors
- `401 Unauthorized`: Authentication failed
- `404 Not Found`: Resource not found
- `409 Conflict`: Duplicate resource (e.g., email, SKU)
- `500 Internal Server Error`: Server-side errors

---

## Testing with Postman

1. Import the API endpoints into Postman
2. Set the base URL to `http://localhost:5000/api`
3. All endpoints accept and return JSON
4. Set `Content-Type: application/json` header for POST/PUT/PATCH requests

### Example Postman Test Flow:

1. **Login**: POST `/api/auth/login`
2. **Get Products**: GET `/api/products`
3. **Create Category**: POST `/api/categories`
4. **Create Product**: POST `/api/products`
5. **Create Customer**: POST `/api/customers`
6. **Create Order**: POST `/api/orders`
7. **Update Stock**: PATCH `/api/products/:id/stock`
8. **Get Inventory**: GET `/api/inventory/transactions`

---

## Data Persistence

⚠️ **Important Notes:**
- All data is stored in-memory
- Data changes during runtime persist until server restart
- No database is used
- Data is reset to initial state on server restart
- Perfect for testing and development

---

## Project Structure

```
backend/
├── server.js              # Express server setup
├── package.json           # Dependencies
├── data/
│   └── index.js          # Data models and storage
└── routes/
    ├── auth.js           # Authentication routes
    ├── products.js       # Product CRUD routes
    ├── categories.js     # Category CRUD routes
    ├── customers.js      # Customer CRUD routes
    ├── orders.js         # Order CRUD routes
    ├── inventory.js      # Inventory transaction routes
    └── settings.js       # Settings routes
```

---

## Support

For issues or questions, please refer to the codebase documentation or contact the development team.
