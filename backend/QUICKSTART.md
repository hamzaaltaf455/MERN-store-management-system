# Quick Start Guide - Store Management System Backend

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- Postman (for API testing)

## Installation Steps

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web framework
- `cors` - Cross-Origin Resource Sharing
- `nodemon` - Auto-restart during development (dev dependency)

### 3. Start the Server

**Production mode:**
```bash
npm start
```

**Development mode (with auto-reload):**
```bash
npm run dev
```

### 4. Verify Server is Running

Open your browser or Postman and navigate to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Store Management API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Testing the API

### Quick Test with Browser

1. Open browser and go to: `http://localhost:5000/api/products`
2. You should see a JSON array of 12 products

### Quick Test with Postman

1. **Login Test:**
   - Method: POST
   - URL: `http://localhost:5000/api/auth/login`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "username": "admin",
       "password": "admin123"
     }
     ```
   - Click Send
   - Expected: User object without password

2. **Get Products Test:**
   - Method: GET
   - URL: `http://localhost:5000/api/products`
   - Click Send
   - Expected: Array of 12 products

3. **Create Order Test:**
   - Method: POST
   - URL: `http://localhost:5000/api/orders`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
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
   - Click Send
   - Expected: New order object with generated ID

## Available Endpoints

### Authentication
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `PATCH /api/products/:id/stock` - Update stock
- `DELETE /api/products/:id` - Delete product

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `PATCH /api/customers/:id/stats` - Update stats
- `DELETE /api/customers/:id` - Delete customer

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/today` - Get today's orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order
- `PATCH /api/orders/:id/cancel` - Cancel order
- `DELETE /api/orders/:id` - Delete order

### Inventory
- `GET /api/inventory/transactions` - Get transactions
- `POST /api/inventory/transactions` - Add transaction
- `POST /api/inventory/stock-in` - Stock in
- `POST /api/inventory/stock-out` - Stock out
- `POST /api/inventory/sale` - Record sale

### Settings
- `GET /api/settings` - Get settings
- `PUT /api/settings` - Update settings

## Default Users

| Username | Password    | Role    |
|----------|-------------|---------|
| admin    | admin123    | admin   |
| manager  | manager123  | manager |
| cashier  | cashier123  | cashier |

## Default Data

The backend comes pre-loaded with:
- **5 Categories**: Electronics, Clothing, Food & Beverages, Home & Garden, Books
- **12 Products**: Various items across categories
- **5 Customers**: Sample customer data
- **0 Orders**: Empty initially
- **0 Inventory Transactions**: Empty initially

## Important Notes

⚠️ **Data Persistence**
- All data is stored in-memory
- Changes persist during runtime
- Data resets when server restarts
- No database required

⚠️ **CORS**
- CORS is enabled for all origins
- Safe for local development
- Modify `server.js` for production use

⚠️ **Error Handling**
- All endpoints return consistent JSON errors
- Check HTTP status codes
- Error messages are descriptive

## Common Commands

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Check Node version
node --version

# Check npm version
npm --version
```

## Troubleshooting

### Server won't start
- Check if port 5000 is available
- Check if Node.js is installed: `node --version`
- Try reinstalling dependencies: `rm -rf node_modules && npm install`

### Cannot access endpoints
- Verify server is running (check terminal output)
- Check URL format: `http://localhost:5000/api/...`
- Ensure Content-Type header is set for POST/PUT requests

### Data not persisting
- This is expected - data is in-memory only
- Data resets on server restart
- Use a database for persistent storage (out of scope)

## Next Steps

1. ✅ Read the full [README.md](README.md) for complete API documentation
2. ✅ Check [TESTING.md](TESTING.md) for comprehensive test scenarios
3. ✅ Test all endpoints with Postman
4. ✅ Integrate with your React frontend

## Support

For detailed API documentation, see [README.md](README.md)

For comprehensive testing guide, see [TESTING.md](TESTING.md)

---

**Happy coding! 🚀**
