# ShilpSangam Artisan Handicraft Marketplace

ShilpSangam is an e-commerce platform connecting rural Indian artisans directly to buyers through verified onboarding, handcrafted product discovery, artisan storytelling, orders, and Razorpay payments.

## Project Structure

```txt
Artisan-MarketPlace/
  Backend/
  Frontend/
  README.md
```

## Features

- Vendor onboarding with KYC
- Admin KYC verification flow
- Warm premium artisan marketplace frontend
- Multi-category craft filtering
- Product cards with handmade badge, artisan name, location, price, rating, wishlist icon, and image
- 30 Indian art forms with 6 products per art form
- Artisan story section with cultural context, village, craft history, and experience
- Cart and checkout summary
- Razorpay backend payment routes
- MongoDB models for users, artisans, products, categories, stories, and orders

## User Flow

```txt
Register
Login
Dashboard
Complete KYC
Admin Verification
Verified Artisan
Create Listings
Buyer Checkout
```

## Frontend

Location:

```txt
Frontend/
```

Run:

```bash
cd Frontend
npm install
npm run dev
```

Open:

```txt
http://localhost:5173
```

See [Frontend README](./Frontend/README.md) for UI, routes, state, KYC, and API details.

## Backend

Location:

```txt
Backend/
```

Run:

```bash
cd Backend
npm install
npm run dev
```

Default backend:

```txt
http://localhost:4000
```

See [Backend README](./Backend/README.md) for environment variables and API documentation.

## Recommended Setup

1. Start MongoDB or use MongoDB Atlas.
2. Add `Backend/.env`.
3. Start backend on port `4000`.
4. Start frontend on port `5173`.
5. Register or login in the frontend.
6. Complete KYC.
7. Use the dashboard, profile, product browsing, stories, cart, and checkout flow.

## Design Direction

The frontend uses a modern traditional artisan aesthetic:

- Terracotta `#C56B46`
- Beige `#F5E6D3`
- Deep Brown `#5C3A21`
- Off White `#FAF7F2`
- Olive Green `#6B8E23`
- Playfair Display headings and Poppins body text
- Responsive product grids
- Rounded cards, soft shadows, large product images, white space, and restrained animation

## Important Integration Note

The backend currently includes models, services, and protected route infrastructure, but the auth route only exposes `/api/auth/test`. The frontend includes a local demo auth flow so the UI can be reviewed immediately. For full production authentication, connect real register/login endpoints in `Backend/routes/authRoutes.js` and update `Frontend/src/store/useAuthStore.js`.
