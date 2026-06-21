# E-Commerce-App (ShopVerse)

Develop e-commerce app by Gaju and Sudhir.

A production-ready MERN stack e-commerce application with JWT authentication, cart management, order processing, and a dynamic home page.

## Features

- **Authentication** - JWT access tokens (15 min) + refresh tokens (7 days, httpOnly cookie)
- **Authorization** - Role-based access control (user/admin)
- **Cart** - Add, update quantity, remove items with stock validation
- **Orders** - Checkout flow, order history, stock deduction
- **Dynamic Home** - Hero carousel, categories, featured/new/top-rated products
- **Security** - Helmet, CORS, rate limiting, input validation, password hashing

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Vite, React Router, Axios |
| Backend  | Node.js, Express, Mongoose          |
| Database | MongoDB                             |
| Auth     | JWT (access + refresh token rotation)|

## Project Structure

```
├── client/                 # React frontend
│   └── src/
│       ├── api/            # API client & interceptors
│       ├── components/     # Reusable UI components
│       ├── context/        # Auth & Cart state
│       ├── pages/          # Route pages
│       ├── routes/         # Route definitions
│       └── utils/          # Helpers
│
└── server/                 # Express backend
    └── src/
        ├── config/         # DB & env config
        ├── constants/      # App constants
        ├── controllers/    # Request handlers
        ├── middleware/     # Auth, validation, errors
        ├── models/         # Mongoose schemas
        ├── routes/         # API routes
        ├── services/       # Business logic
        ├── utils/          # Helpers
        ├── validators/     # Request validation
        └── scripts/        # Seed script
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally or MongoDB Atlas

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

```bash
# Server
cp server/.env.example server/.env

# Client
cp client/.env.example client/.env
```

Edit `server/.env` with your MongoDB URI and JWT secrets.

### 3. Seed the database

```bash
npm run seed
```

Demo accounts:
- **User:** user@shop.com / user123
- **Admin:** admin@shop.com / admin123

### 4. Run the app

Terminal 1 (backend):
```bash
npm run dev:server
```

Terminal 2 (frontend):
```bash
npm run dev:client
```

- Frontend: http://localhost:5173
- API: http://localhost:5000/api

## API Endpoints

### Auth
| Method | Endpoint           | Description        |
|--------|--------------------|--------------------|
| POST   | /api/auth/register | Register user      |
| POST   | /api/auth/login    | Login              |
| POST   | /api/auth/refresh  | Refresh access token|
| POST   | /api/auth/logout   | Logout             |
| GET    | /api/auth/me       | Get profile        |

### Products
| Method | Endpoint                    | Description     |
|--------|-----------------------------|-----------------|
| GET    | /api/products               | List products   |
| GET    | /api/products/:slug         | Product detail  |
| GET    | /api/products/categories    | List categories |

### Cart (authenticated)
| Method | Endpoint                      | Description    |
|--------|-------------------------------|----------------|
| GET    | /api/cart                     | Get cart       |
| POST   | /api/cart/items               | Add item       |
| PATCH  | /api/cart/items/:productId    | Update qty     |
| DELETE | /api/cart/items/:productId    | Remove item    |

### Orders (authenticated)
| Method | Endpoint              | Description      |
|--------|-----------------------|------------------|
| POST   | /api/orders           | Place order      |
| GET    | /api/orders           | List user orders |
| GET    | /api/orders/:orderId  | Order detail     |

### Home
| Method | Endpoint    | Description          |
|--------|-------------|----------------------|
| GET    | /api/home   | Dynamic home page data|

## License

MIT
"# E-Commerce-App" 
