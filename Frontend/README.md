# ShilpSangam Frontend

Warm premium React frontend for ShilpSangam, an artisan handicraft marketplace.

## Tech Stack

- React 18 with Vite
- Tailwind CSS
- Zustand for auth/cart state
- React Router for pages
- Framer Motion for subtle animation
- Lucide React icons

## Main Screens

- Home marketplace with ShilpSangam logo, hero, navbar search, 30 clickable art forms, featured handicrafts, artisans, handmade value section, stories, testimonials, About Us, FAQs, and footer
- Art form detail page at `/art/:id` with traditional backstory, products, prices, artisan names, ratings, and reviews
- Login and Register flow
- Dashboard with KYC banner, analytics cards, activity, notifications, and orders
- Multi-step KYC page
- Profile page with artisan badge, portfolio, uploaded products, and activity
- Cart page with quantity controls and checkout summary

## Auth Flow

Before login, the navbar shows:

- Home
- Sign In
- Register
- Orders icon
- Wishlist icon
- Cart icon

After login, the navbar shows:

- Home
- Profile dropdown
- Orders icon
- Wishlist icon
- Cart icon

Registration supports two roles:

- `User`: goes to dashboard and does not need KYC.
- `Artisan`: goes to the KYC page after registration.

The current demo login stores a local user in `localStorage` because the backend `authRoutes.js` currently only exposes `/api/auth/test`. When real register/login endpoints are added, update `src/store/useAuthStore.js` and `src/lib/api.js`.

## KYC Flow

The KYC page is located at `/kyc` and contains:

1. Identity details
2. Shop details
3. Aadhaar, PAN, selfie, and portfolio upload
4. Bank details
5. Review and submit

Submission calls:

```txt
POST /api/artisans/apply-kyc
```

If the backend is unavailable, the UI still shows the correct "KYC Under Verification" state for demo purposes.

## Backend API Connections

Configured in `src/lib/api.js`.

Default base URL:

```txt
http://localhost:4000/api
```

Override with:

```txt
VITE_API_BASE_URL=http://localhost:4000/api
```

Used endpoints:

- `GET /products/products`
- `GET /categories`
- `GET /stories`
- `GET /artisans/all-artisans`
- `POST /artisans/apply-kyc`
- `POST /orders/create-order`
- `POST /payments/create-razorpay-order`

## Run Frontend

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
npm run dev
```

Open:

```txt
http://localhost:5173
```

## Art Forms and Products

The data file `src/data/artisanData.js` includes 30 Indian art forms:

Madhubani, Warli, Kalamkari, Pattachitra, Tanjore, Phad, Gond, Bhil, Miniature, Cheriyal, Rogan, Chikankari, Bandhani, Leheriya, Blue Pottery, Dhokra, Bidriware, Meenakari, Zardozi, Kutch Embroidery, Pashmina, Ikat, Channapatna Toys, Kondapalli Toys, Thangka, Aipan, Saura, Pichwai, Terracotta, and Palm Leaf Engraving.

Each art form generates six products with artisan name, village, handmade badge, price, rating, story, and stable local image data.

## Image Notes

Product and art-form images are generated as local SVG image data so the UI never appears broken when external image providers block requests. For production, replace them with uploaded Cloudinary assets or licensed images from each artisan/product.
