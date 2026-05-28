# ShilpSangam Backend

Node.js and Express backend for ShilpSangam, the Artisan Handicraft Marketplace.

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication middleware
- Multer uploads
- Cloudinary storage helper
- Razorpay payment integration

## Folder Structure

```txt
Backend/
  app.js
  server.js
  config/
  controllers/
  middlewares/
  models/
  routes/
  services/
  utils/
```

## Environment Variables

Create `Backend/.env`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

## Install and Run

```bash
npm install
npm run dev
```

Production:

```bash
npm start
```

## API Routes

Base URL:

```txt
http://localhost:4000/api
```

### Auth

- `GET /auth/test`

Current auth route is only a test route. The user model and auth service exist, so login/register routes can be connected next.

### Artisans

- `POST /artisans/apply-kyc`
- `GET /artisans/profile`
- `PUT /artisans/update`
- `GET /artisans/all-artisans`
- `PUT /artisans/kyc/:id`

### Products

- `POST /products/add-product`
- `GET /products/products`
- `GET /products/product/:id`
- `PUT /products/update-product/:id`
- `DELETE /products/delete-product/:id`

### Categories

- `POST /categories`
- `GET /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`

### Stories

- `POST /stories`
- `GET /stories`
- `PUT /stories/:id`
- `DELETE /stories/:id`

### Orders

- `POST /orders/create-order`
- `GET /orders/my-orders`
- `GET /orders/all-orders`
- `PUT /orders/status/:id`

### Payments

- `POST /payments/create-razorpay-order`
- `POST /payments/verify-payment`

## Notes

- Protected routes expect a valid authenticated user from `protect`.
- Artisan product creation requires approved KYC.
- Payment routes require Razorpay credentials.
- File upload routes use Multer and then upload to Cloudinary.
