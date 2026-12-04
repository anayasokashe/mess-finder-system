# Mess Finding System — Full-Stack Web Application

A full-stack web application designed for college students in **Kasba Bawda, Kolhapur** to discover, compare, review, save, and contact authentic Maharashtrian student messes.

---

## 🌟 Technology Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, Lucide React icons, React Router DOM v7
- **Backend**: Node.js, Express.js (RESTful API architecture)
- **Database**: MongoDB with Mongoose ODM (includes an automatic local-storage fallback for sandbox previews)
- **Authentication**: JSON Web Tokens (JWT) & `bcryptjs` password hashing
- **Security**: Role-Based Access Control (RBAC) for Students, Mess Owners, and Campus Admins

---

## 🚀 Quick Start in VS Code (Local Setup)

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- **MongoDB** (Local Community Server OR free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### 2. Installation
Open the project directory in VS Code or your terminal:

```bash
# 1. Install dependencies
npm install

# 2. Setup your environment variables
cp .env.example .env
```

### 3. Environment Variables Configuration (`.env`)
Open your newly created `.env` file and configure:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/mess-finding-system
JWT_SECRET=your-secure-jwt-secret-key-2026
```

> **Note on MongoDB**:
> - If you have MongoDB installed locally, ensure the service is running (`mongod` or `brew services start mongodb-community`).
> - If using **MongoDB Atlas**, paste your connection string (e.g., `mongodb+srv://<username>:<password>@cluster0.mongodb.net/mess-finding-system?retryWrites=true&w=majority`).
> - If MongoDB is not yet running, the system will automatically utilize a seamless local fallback database (`data/local-db.json`) so the app never crashes!

### 4. Running the Application
```bash
# Start full-stack development server (Express API + Vite Frontend on port 3000)
npm run dev
```

Visit **http://localhost:3000** in your web browser.

---

## 🔑 Pre-Seeded Demo Accounts for Testing

| Role | Name / Mess | Email | Password |
|---|---|---|---|
| **Campus Admin** | Campus System Admin | `admin@messfinding.kolhapur` | `admin1234` |
| **Mess Owner** | Annapurna Mess Owner | `annapurna@mess.com` | `demo1234` |
| **Mess Owner** | Randive Mess Owner | `randive@mess.com` | `demo1234` |
| **Mess Owner** | Pingale Mess Owner | `pingale@mess.com` | `demo1234` |
| **Mess Owner** | On The Way Mess Owner | `ontheway@mess.com` | `demo1234` |
| **Student** | Sanket Patil | `sanket@student.dyp.edu` | `student1234` |

*(Convenient 1-click test buttons are also provided on both the Owner and Admin login pages).*

---

## 📁 Project Structure

```
├── server.ts                   # Express server entry point mounting API & Vite
├── server/                     # Backend Source
│   ├── config/
│   │   └── db.ts               # MongoDB connection, Mongoose binding & fallback
│   ├── models/                 # Mongoose Data Schemas
│   │   ├── User.ts             # Student, Owner, and Admin schema with bcrypt
│   │   ├── Mess.ts             # Mess listing schema with weekly menu & timings
│   │   ├── Review.ts           # Student reviews schema with ratings
│   │   └── Favourite.ts        # Saved messes relational schema
│   ├── middleware/
│   │   └── auth.ts             # JWT authentication & Role-Based Access Control
│   ├── controllers/            # Request handlers & business logic
│   │   ├── authController.ts
│   │   ├── messController.ts
│   │   ├── reviewController.ts
│   │   ├── favouriteController.ts
│   │   ├── ownerController.ts
│   │   └── adminController.ts
│   ├── routes/                 # REST API Route declarations
│   │   ├── authRoutes.ts
│   │   ├── messRoutes.ts
│   │   ├── reviewRoutes.ts
│   │   ├── favouriteRoutes.ts
│   │   ├── ownerRoutes.ts
│   │   └── adminRoutes.ts
│   └── data/
│       └── seedData.ts         # Full sample database seed
├── src/                        # Frontend React Source
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.tsx          # Responsive navigation with badge counts
│   │   ├── HeroSection.tsx     # Hero banner with search and 2x2 stats
│   │   ├── FilterToolbar.tsx   # Budget slider, cuisine tabs, sorting
│   │   ├── MessCard.tsx        # Mess cards with tel: buttons and actions
│   │   └── Footer.tsx          # Local Kolhapur footer
│   ├── pages/                  # Route views
│   │   ├── HomePage.tsx        # Discovery & Search
│   │   ├── MessDetailPage.tsx  # Full menu, timings, reviews, Google Maps
│   │   ├── ComparePage.tsx     # 3-way side-by-side comparison table
│   │   ├── SavedPage.tsx       # Favourites list
│   │   ├── OwnerLoginPage.tsx  # Owner authentication
│   │   ├── OwnerDashboardPage.tsx # Restricted owner editing portal
│   │   ├── AdminLoginPage.tsx  # Campus admin authentication
│   │   └── AdminDashboardPage.tsx # Full CRUD & distance calibration
│   ├── context/
│   │   └── MessContext.tsx     # React State & API Bridge
│   ├── services/
│   │   └── api.ts              # Typed client-side fetch client
│   ├── types.ts                # TypeScript data interfaces
│   ├── App.tsx                 # Router & Layout
│   └── main.tsx                # Client entry point
├── package.json
└── tsconfig.json
```

---

## 📡 REST API Reference

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a student, owner, or admin account.
- `POST /api/auth/login` — Log in and receive a signed JWT token.
- `GET /api/auth/me` — Retrieve current authenticated user profile (`Bearer <token>`).
- `POST /api/auth/logout` — Invalidate session.

### 🍛 Mess Listings (`/api/messes`)
- `GET /api/messes` — Retrieve mess listings with search (`?q=`), cuisine filter (`?cuisine=`), budget cap (`?maxPrice=`), minimum seating (`?minSeats=`), and sort order (`?sortBy=rating|price-asc|price-desc|distance`).
- `GET /api/messes/:id` — Retrieve full mess details including weekly menu and timings.

### ⭐ Reviews (`/api/reviews`)
- `GET /api/reviews/mess/:messId` — List reviews for a specific mess.
- `POST /api/reviews` — Submit a new student review (1–5 stars with comments, updates average rating).

### ❤️ Favourites (`/api/favourites`)
- `GET /api/favourites` — Retrieve saved mess IDs.
- `POST /api/favourites/toggle` — Toggle save/unsave for a mess.

### 👨‍🍳 Owner Portal (`/api/owner`)
*(Requires Owner or Admin JWT)*
- `GET /api/owner/my-mess` — Retrieve the mess assigned to the logged-in owner.
- `PUT /api/owner/mess/:id` — Update monthly price, menu, timings, seats, phone, and images.
- `POST /api/owner/mess` — Register a new mess listing.

### 🛡️ Campus Admin (`/api/admin`)
*(Requires Admin JWT)*
- `GET /api/admin/stats` — Overall statistics (total messes, reviews, users, contacts verified).
- `POST /api/admin/messes` — Add a new mess listing.
- `PUT /api/admin/messes/:id` — Edit any mess listing.
- `DELETE /api/admin/messes/:id` — Delete a mess listing.
- `PUT /api/admin/messes/:id/distance` — Calibrate campus distance in kilometers.
- `GET /api/admin/users` — List registered users and owners.
- `DELETE /api/admin/users/:id` — Delete a user account.
- `POST /api/admin/reset-data` — Reset database to original sample seed dataset.

---

## 📜 License & Acknowledgements
Built for college students in **Kasba Bawda, Kolhapur**.
Special thanks to local messes in Kasba Bawda for supporting students with authentic Maharashtrian meals!
