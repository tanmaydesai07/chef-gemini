# Blinkit Clone Backend

Backend API for Blinkit clone application built with Node.js and Express.

## Features

- ✅ Product management
- ✅ Cart management (add, update, remove items)
- ✅ Order management (create, track, cancel orders)
- ✅ COD (Cash on Delivery) payment
- ✅ RESTful API design
- ✅ CORS enabled

## Installation

```bash
npm install
```

## Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Products

- `GET /api/products` - Get all products (optional: ?category=CategoryName)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories/all` - Get all categories

### Cart

- `GET /api/cart/:sessionId` - Get cart for a session
- `POST /api/cart/:sessionId/add` - Add item to cart
  - Body: `{ productId, quantity }`
- `PUT /api/cart/:sessionId/update` - Update cart item quantity
  - Body: `{ productId, quantity }`
- `DELETE /api/cart/:sessionId/remove/:productId` - Remove item from cart
- `DELETE /api/cart/:sessionId/clear` - Clear entire cart

### Orders

- `POST /api/orders/create` - Create new order
  - Body: `{ userId, sessionId, items, deliveryAddress, paymentMethod, totalAmount, deliveryFee, platformFee }`
- `GET /api/orders/:orderId` - Get order by ID
- `GET /api/orders/user/:userId` - Get all orders for a user
- `PUT /api/orders/:orderId/status` - Update order status
  - Body: `{ status, message }`
- `PUT /api/orders/:orderId/cancel` - Cancel order
  - Body: `{ reason }`

### Payment

- `POST /api/payment/cod/verify` - Verify COD availability
  - Body: `{ amount, pincode }`
- `GET /api/payment/methods` - Get available payment methods

### Health Check

- `GET /api/health` - Server health check

## Order Status Flow

1. `PLACED` - Order has been placed
2. `CONFIRMED` - Order confirmed by store
3. `PREPARING` - Order is being prepared
4. `OUT_FOR_DELIVERY` - Order is out for delivery
5. `DELIVERED` - Order delivered successfully
6. `CANCELLED` - Order cancelled

## Payment Methods

Currently supported:
- **COD (Cash on Delivery)**
  - Min amount: ₹50
  - Max amount: ₹10,000

## Data Storage

Currently using in-memory storage (Map objects). For production, integrate with a database like MongoDB, PostgreSQL, or MySQL.

## Environment Variables

Create a `.env` file:
```
PORT=5000
```

## Technologies Used

- Node.js
- Express.js
- CORS
- UUID (for generating unique IDs)
