# Postman Testing Guide

This guide provides detailed test scenarios for all API endpoints.

## Setup

1. Start the backend server: `npm start` (from backend directory)
2. Server runs on: `http://localhost:5000`
3. Base API URL: `http://localhost:5000/api`

---

## Test Scenarios

### 1. Authentication Tests

#### Test 1.1: Successful Login (Admin)
```
Method: POST
URL: http://localhost:5000/api/auth/login
Headers: Content-Type: application/json
Body (raw JSON):
{
  "username": "admin",
  "password": "admin123"
}

Expected: 200 OK with user object (without password)
```

#### Test 1.2: Successful Login (Manager)
```
Method: POST
URL: http://localhost:5000/api/auth/login
Body:
{
  "username": "manager",
  "password": "manager123"
}

Expected: 200 OK with user object
```

#### Test 1.3: Failed Login - Wrong Password
```
Method: POST
URL: http://localhost:5000/api/auth/login
Body:
{
  "username": "admin",
  "password": "wrongpassword"
}

Expected: 401 Unauthorized
```

#### Test 1.4: Failed Login - Missing Fields
```
Method: POST
URL: http://localhost:5000/api/auth/login
Body:
{
  "username": "admin"
}

Expected: 400 Bad Request
```

---

### 2. Category Tests

#### Test 2.1: Get All Categories
```
Method: GET
URL: http://localhost:5000/api/categories

Expected: 200 OK with array of 5 categories
```

#### Test 2.2: Get Category by ID
```
Method: GET
URL: http://localhost:5000/api/categories/1

Expected: 200 OK with Electronics category
```

#### Test 2.3: Get Non-existent Category
```
Method: GET
URL: http://localhost:5000/api/categories/999

Expected: 404 Not Found
```

#### Test 2.4: Create New Category
```
Method: POST
URL: http://localhost:5000/api/categories
Headers: Content-Type: application/json
Body:
{
  "name": "Sports Equipment",
  "description": "Sports and fitness products"
}

Expected: 201 Created with new category object
```

#### Test 2.5: Create Category - Duplicate Name
```
Method: POST
URL: http://localhost:5000/api/categories
Body:
{
  "name": "Electronics",
  "description": "Duplicate category"
}

Expected: 409 Conflict
```

#### Test 2.6: Create Category - Missing Name
```
Method: POST
URL: http://localhost:5000/api/categories
Body:
{
  "description": "No name provided"
}

Expected: 400 Bad Request
```

#### Test 2.7: Update Category
```
Method: PUT
URL: http://localhost:5000/api/categories/1
Body:
{
  "description": "Updated description for electronics"
}

Expected: 200 OK with updated category
```

#### Test 2.8: Delete Category (should fail - has products)
```
Method: DELETE
URL: http://localhost:5000/api/categories/1

Expected: 400 Bad Request (category has products)
```

#### Test 2.9: Delete Empty Category
```
First create a category, then delete it:

Method: DELETE
URL: http://localhost:5000/api/categories/{id}

Expected: 200 OK
```

---

### 3. Product Tests

#### Test 3.1: Get All Products
```
Method: GET
URL: http://localhost:5000/api/products

Expected: 200 OK with array of 12 products
```

#### Test 3.2: Get Active Products Only
```
Method: GET
URL: http://localhost:5000/api/products?status=active

Expected: 200 OK with array of active products (11 items)
```

#### Test 3.3: Get Low Stock Products
```
Method: GET
URL: http://localhost:5000/api/products?lowStock=true

Expected: 200 OK with products where stock <= lowStockThreshold
```

#### Test 3.4: Get Products by Category
```
Method: GET
URL: http://localhost:5000/api/products?categoryId=1

Expected: 200 OK with Electronics products only
```

#### Test 3.5: Get Product by ID
```
Method: GET
URL: http://localhost:5000/api/products/1

Expected: 200 OK with Wireless Mouse product
```

#### Test 3.6: Create New Product
```
Method: POST
URL: http://localhost:5000/api/products
Body:
{
  "name": "Gaming Keyboard",
  "sku": "ELEC-099",
  "categoryId": 1,
  "price": 79.99,
  "cost": 40.00,
  "stock": 50,
  "lowStockThreshold": 10,
  "status": "active",
  "description": "RGB mechanical gaming keyboard"
}

Expected: 201 Created with new product
```

#### Test 3.7: Create Product - Duplicate SKU
```
Method: POST
URL: http://localhost:5000/api/products
Body:
{
  "name": "Another Mouse",
  "sku": "ELEC-001",
  "categoryId": 1,
  "price": 29.99,
  "cost": 15.00,
  "stock": 10
}

Expected: 409 Conflict
```

#### Test 3.8: Create Product - Invalid Category
```
Method: POST
URL: http://localhost:5000/api/products
Body:
{
  "name": "Test Product",
  "sku": "TEST-001",
  "categoryId": 999,
  "price": 10.00,
  "cost": 5.00,
  "stock": 10
}

Expected: 400 Bad Request
```

#### Test 3.9: Create Product - Missing Required Fields
```
Method: POST
URL: http://localhost:5000/api/products
Body:
{
  "name": "Incomplete Product",
  "sku": "TEST-002"
}

Expected: 400 Bad Request
```

#### Test 3.10: Update Product
```
Method: PUT
URL: http://localhost:5000/api/products/1
Body:
{
  "price": 34.99,
  "stock": 50,
  "description": "Updated wireless mouse description"
}

Expected: 200 OK with updated product
```

#### Test 3.11: Update Product Stock (Add)
```
Method: PATCH
URL: http://localhost:5000/api/products/1/stock
Body:
{
  "quantity": 20
}

Expected: 200 OK with increased stock
```

#### Test 3.12: Update Product Stock (Subtract)
```
Method: PATCH
URL: http://localhost:5000/api/products/1/stock
Body:
{
  "quantity": -5
}

Expected: 200 OK with decreased stock
```

#### Test 3.13: Delete Product
```
Method: DELETE
URL: http://localhost:5000/api/products/11

Expected: 200 OK
```

---

### 4. Customer Tests

#### Test 4.1: Get All Customers
```
Method: GET
URL: http://localhost:5000/api/customers

Expected: 200 OK with array of 5 customers
```

#### Test 4.2: Get Customer by ID
```
Method: GET
URL: http://localhost:5000/api/customers/1

Expected: 200 OK with John Doe customer
```

#### Test 4.3: Create New Customer
```
Method: POST
URL: http://localhost:5000/api/customers
Body:
{
  "name": "Test Customer",
  "email": "test@example.com",
  "phone": "+1-555-9999",
  "address": "123 Test St, Test City, TS 12345"
}

Expected: 201 Created
```

#### Test 4.4: Create Customer - Duplicate Email
```
Method: POST
URL: http://localhost:5000/api/customers
Body:
{
  "name": "Another John",
  "email": "john@example.com",
  "phone": "+1-555-0000"
}

Expected: 409 Conflict
```

#### Test 4.5: Create Customer - Invalid Email
```
Method: POST
URL: http://localhost:5000/api/customers
Body:
{
  "name": "Bad Email Customer",
  "email": "not-an-email",
  "phone": "+1-555-0000"
}

Expected: 400 Bad Request
```

#### Test 4.6: Update Customer
```
Method: PUT
URL: http://localhost:5000/api/customers/1
Body:
{
  "phone": "+1-555-1111",
  "address": "456 New Address St"
}

Expected: 200 OK with updated customer
```

#### Test 4.7: Update Customer Stats
```
Method: PATCH
URL: http://localhost:5000/api/customers/1/stats
Body:
{
  "orderTotal": 150.50
}

Expected: 200 OK with updated totalSpent and orderCount
```

#### Test 4.8: Delete Customer (should fail if has orders)
```
Method: DELETE
URL: http://localhost:5000/api/customers/1

Expected: 400 Bad Request if customer has orders, otherwise 200 OK
```

---

### 5. Order Tests

#### Test 5.1: Get All Orders
```
Method: GET
URL: http://localhost:5000/api/orders

Expected: 200 OK with array of orders (initially empty)
```

#### Test 5.2: Create Order
```
Method: POST
URL: http://localhost:5000/api/orders
Body:
{
  "customerId": 1,
  "items": [
    {
      "productId": 1,
      "name": "Wireless Mouse",
      "price": 29.99,
      "quantity": 2
    },
    {
      "productId": 3,
      "name": "USB-C Cable",
      "price": 12.99,
      "quantity": 1
    }
  ],
  "subtotal": 72.97,
  "tax": 7.30,
  "total": 80.27
}

Expected: 201 Created with new order
```

#### Test 5.3: Create Order - Guest Customer
```
Method: POST
URL: http://localhost:5000/api/orders
Body:
{
  "customerId": null,
  "items": [
    {
      "productId": 4,
      "name": "T-Shirt (Medium)",
      "price": 19.99,
      "quantity": 1
    }
  ],
  "subtotal": 19.99,
  "tax": 2.00,
  "total": 21.99
}

Expected: 201 Created
```

#### Test 5.4: Create Order - Insufficient Stock
```
Method: POST
URL: http://localhost:5000/api/orders
Body:
{
  "customerId": 1,
  "items": [
    {
      "productId": 11,
      "name": "Wireless Headphones",
      "price": 89.99,
      "quantity": 5
    }
  ],
  "subtotal": 449.95,
  "tax": 45.00,
  "total": 494.95
}

Expected: 400 Bad Request (insufficient stock)
```

#### Test 5.5: Create Order - Invalid Product
```
Method: POST
URL: http://localhost:5000/api/orders
Body:
{
  "customerId": 1,
  "items": [
    {
      "productId": 999,
      "name": "Non-existent Product",
      "price": 10.00,
      "quantity": 1
    }
  ],
  "subtotal": 10.00,
  "tax": 1.00,
  "total": 11.00
}

Expected: 400 Bad Request
```

#### Test 5.6: Create Order - Empty Items
```
Method: POST
URL: http://localhost:5000/api/orders
Body:
{
  "customerId": 1,
  "items": [],
  "subtotal": 0,
  "tax": 0,
  "total": 0
}

Expected: 400 Bad Request
```

#### Test 5.7: Get Today's Orders
```
Method: GET
URL: http://localhost:5000/api/orders/today

Expected: 200 OK with orders created today
```

#### Test 5.8: Get Orders by Customer
```
Method: GET
URL: http://localhost:5000/api/orders?customerId=1

Expected: 200 OK with customer's orders
```

#### Test 5.9: Get Orders by Status
```
Method: GET
URL: http://localhost:5000/api/orders?status=completed

Expected: 200 OK with completed orders
```

#### Test 5.10: Get Order by ID
```
Method: GET
URL: http://localhost:5000/api/orders/{orderId}

Expected: 200 OK with specific order
```

#### Test 5.11: Update Order Status
```
Method: PUT
URL: http://localhost:5000/api/orders/{orderId}
Body:
{
  "status": "cancelled"
}

Expected: 200 OK with updated order
```

#### Test 5.12: Cancel Order
```
Method: PATCH
URL: http://localhost:5000/api/orders/{orderId}/cancel

Expected: 200 OK with cancelled order
```

#### Test 5.13: Delete Order
```
Method: DELETE
URL: http://localhost:5000/api/orders/{orderId}

Expected: 200 OK
```

---

### 6. Inventory Tests

#### Test 6.1: Get All Transactions
```
Method: GET
URL: http://localhost:5000/api/inventory/transactions

Expected: 200 OK with array of transactions
```

#### Test 6.2: Get Transactions by Product
```
Method: GET
URL: http://localhost:5000/api/inventory/transactions?productId=1

Expected: 200 OK with product's transactions
```

#### Test 6.3: Get Transactions by Type
```
Method: GET
URL: http://localhost:5000/api/inventory/transactions?type=stock_in

Expected: 200 OK with stock_in transactions
```

#### Test 6.4: Add Stock In Transaction
```
Method: POST
URL: http://localhost:5000/api/inventory/stock-in
Body:
{
  "productId": 1,
  "quantity": 50,
  "notes": "Weekly restock from supplier"
}

Expected: 201 Created
```

#### Test 6.5: Add Stock Out Transaction
```
Method: POST
URL: http://localhost:5000/api/inventory/stock-out
Body:
{
  "productId": 2,
  "quantity": 3,
  "notes": "Damaged items removed"
}

Expected: 201 Created
```

#### Test 6.6: Record Sale Transaction
```
Method: POST
URL: http://localhost:5000/api/inventory/sale
Body:
{
  "productId": 1,
  "quantity": 2,
  "orderId": "abc123xyz"
}

Expected: 201 Created
```

#### Test 6.7: Add Generic Transaction
```
Method: POST
URL: http://localhost:5000/api/inventory/transactions
Body:
{
  "productId": 3,
  "type": "adjustment",
  "quantity": -5,
  "notes": "Stock count adjustment"
}

Expected: 201 Created
```

---

### 7. Settings Tests

#### Test 7.1: Get Settings
```
Method: GET
URL: http://localhost:5000/api/settings

Expected: 200 OK with settings object
```

#### Test 7.2: Update Settings
```
Method: PUT
URL: http://localhost:5000/api/settings
Body:
{
  "storeName": "Updated Store Name",
  "taxPercentage": 15,
  "lowStockThreshold": 5
}

Expected: 200 OK with updated settings
```

#### Test 7.3: Update Settings - Invalid Tax
```
Method: PUT
URL: http://localhost:5000/api/settings
Body:
{
  "taxPercentage": 150
}

Expected: 400 Bad Request
```

---

### 8. Health Check Test

#### Test 8.1: Health Check
```
Method: GET
URL: http://localhost:5000/api/health

Expected: 200 OK with status message
```

---

## Complete Test Flow

Follow this sequence to test the complete workflow:

1. **Login** → POST `/api/auth/login`
2. **View Categories** → GET `/api/categories`
3. **View Products** → GET `/api/products`
4. **Create Customer** → POST `/api/customers`
5. **Create Order** → POST `/api/orders`
6. **Check Updated Product Stock** → GET `/api/products/{id}`
7. **Check Customer Stats** → GET `/api/customers/{id}`
8. **View Inventory Transactions** → GET `/api/inventory/transactions`
9. **Add Stock** → POST `/api/inventory/stock-in`
10. **Update Settings** → PUT `/api/settings`

---

## Common Issues and Solutions

### Issue 1: Cannot POST / PUT
**Solution**: Ensure `Content-Type: application/json` header is set

### Issue 2: 404 Not Found on all endpoints
**Solution**: Check if server is running and URL is correct (http://localhost:5000/api)

### Issue 3: CORS errors
**Solution**: CORS is enabled by default. Ensure frontend runs on different port

### Issue 4: Data resets after server restart
**Solution**: This is expected behavior - no database, data is in-memory

---

## Postman Collection Import (Optional)

You can create a Postman Collection with all these tests and import/export for easy sharing.

Save tests in a collection structure:
```
Store Management API
├── Authentication
│   ├── Login - Admin
│   ├── Login - Manager
│   └── Login - Cashier
├── Categories
│   ├── Get All
│   ├── Get by ID
│   ├── Create
│   ├── Update
│   └── Delete
├── Products
│   ├── Get All
│   ├── Get by ID
│   ├── Create
│   ├── Update
│   ├── Update Stock
│   └── Delete
... (and so on)
```

---

## Response Time Benchmarks

Expected response times (approximate):
- GET requests: < 10ms
- POST requests: < 20ms
- PUT/PATCH requests: < 20ms
- DELETE requests: < 15ms

If experiencing slower times, check server resources or network connection.
