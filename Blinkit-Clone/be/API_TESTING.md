# API Testing Guide

Test the backend APIs using curl or any API client like Postman.

## Base URL
```
http://localhost:5000
```

## Test Commands (PowerShell)

### 1. Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/health" -Method GET
```

### 2. Get All Products
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products" -Method GET
```

### 3. Get Products by Category
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products?category=Vegetables" -Method GET
```

### 4. Get Product by ID
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products/1" -Method GET
```

### 5. Get All Categories
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products/categories/all" -Method GET
```

### 6. Get Cart
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/cart/session123" -Method GET
```

### 7. Add Item to Cart
```powershell
$body = @{
    productId = 1
    quantity = 2
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/cart/session123/add" -Method POST -Body $body -ContentType "application/json"
```

### 8. Update Cart Item
```powershell
$body = @{
    productId = 1
    quantity = 3
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/cart/session123/update" -Method PUT -Body $body -ContentType "application/json"
```

### 9. Remove Item from Cart
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/cart/session123/remove/1" -Method DELETE
```

### 10. Get Payment Methods
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/payment/methods" -Method GET
```

### 11. Verify COD Payment
```powershell
$body = @{
    amount = 500
    pincode = "110001"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/payment/cod/verify" -Method POST -Body $body -ContentType "application/json"
```

### 12. Create Order
```powershell
$body = @{
    userId = "user123"
    sessionId = "session123"
    items = @(
        @{
            product = @{
                id = 1
                name = "Fresh Tomatoes"
                price = 35
            }
            quantity = 2
        }
    )
    deliveryAddress = @{
        name = "John Doe"
        phone = "9876543210"
        address = "123 Main St"
        city = "Mumbai"
        pincode = "400001"
    }
    paymentMethod = "COD"
    totalAmount = 70
    deliveryFee = 0
    platformFee = 0
} | ConvertTo-Json -Depth 10

Invoke-RestMethod -Uri "http://localhost:5000/api/orders/create" -Method POST -Body $body -ContentType "application/json"
```

### 13. Get Order by ID
```powershell
# Replace {orderId} with actual order ID from create order response
Invoke-RestMethod -Uri "http://localhost:5000/api/orders/{orderId}" -Method GET
```

### 14. Get User Orders
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/orders/user/user123" -Method GET
```

### 15. Update Order Status
```powershell
$body = @{
    status = "CONFIRMED"
    message = "Order confirmed by store"
} | ConvertTo-Json

# Replace {orderId} with actual order ID
Invoke-RestMethod -Uri "http://localhost:5000/api/orders/{orderId}/status" -Method PUT -Body $body -ContentType "application/json"
```

### 16. Cancel Order
```powershell
$body = @{
    reason = "Changed my mind"
} | ConvertTo-Json

# Replace {orderId} with actual order ID
Invoke-RestMethod -Uri "http://localhost:5000/api/orders/{orderId}/cancel" -Method PUT -Body $body -ContentType "application/json"
```

### 17. Clear Cart
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/cart/session123/clear" -Method DELETE
```

## Testing Flow

1. Get all products
2. Add items to cart
3. View cart
4. Verify COD payment
5. Create order
6. Get order details
7. Update order status
8. Track order history

## Response Format

All responses follow this structure:
```json
{
  "success": true/false,
  "data": { ... },
  "message": "Optional message"
}
```
