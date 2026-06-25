# 🌿 What's Fare is Fair — MERN Stack Restaurant App
**Minor Project | CSE 3839 | Full-Stack Web Development with MERN | Sem 6**

---

## Project Structure

```
restaurant-app/
├── backend/
│   ├── server.js            # Express app entry point
│   ├── .env                 # Environment variables
│   ├── seed.js              # Database seeder
│   ├── models/
│   │   ├── Consumer.js      # Consumer schema
│   │   └── MenuItem.js      # Menu item schema
│   └── routes/
│       ├── consumers.js     # Consumer REST APIs
│       └── menu.js          # Menu REST APIs
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.js
        ├── index.js
        ├── styles/App.css
        ├── components/
        │   └── Navbar.js
        └── pages/
            ├── Home.js          # Landing page
            ├── Menu.js          # Menu with price filter
            ├── ConsumerForm.js  # Registration form
            └── Dashboard.js     # Admin dashboard
```

---

## Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm

---

## Setup & Run

### 1. Clone / unzip the project

### 2. Start MongoDB
```bash
mongod
```

### 3. Backend Setup
```bash
cd backend
npm install
# Edit .env → set MONGO_URI if using Atlas
node seed.js        # Seed initial menu data
npm run dev         # Starts on http://localhost:5000
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm start           # Starts on http://localhost:3000
```

---

## REST API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| POST   | /api/consumers     | Register a new consumer  |
| GET    | /api/consumers     | Fetch all consumers      |
| POST   | /api/menu          | Add a new menu item      |
| GET    | /api/menu          | Fetch all menu items     |
| GET    | /api/menu?maxPrice=100 | Items under ₹100    |
| GET    | /api/menu?minPrice=100&maxPrice=500 | Price range |
| GET    | /api/health        | Health check             |

---

## MongoDB Collections

### `consumers`
| Field     | Type   | Required | Validation           |
|-----------|--------|----------|----------------------|
| name      | String | ✅       | Min 2 chars          |
| email     | String | ✅       | Unique, valid format |
| phone     | String | ✅       | Exactly 10 digits    |

### `menuItems`
| Field       | Type   | Required | Notes               |
|-------------|--------|----------|---------------------|
| name        | String | ✅       |                     |
| description | String | ✅       |                     |
| price       | Number | ✅       | Non-negative        |
| category    | String | –        | Enum (5 categories) |
| available   | Bool   | –        | Default: true       |

---

## Pages & Routes

| URL          | Page              | Description                     |
|--------------|-------------------|---------------------------------|
| /            | Home              | Landing page with hero section  |
| /menu        | Menu              | Menu cards with price filter    |
| /consumers   | Consumer Form     | Registration form               |
| /dashboard   | Dashboard         | Admin panel                     |

---

## Course Outcomes Addressed
- **CO1**: Node.js + MongoDB environment configured
- **CO2**: RESTful APIs with Express + Mongoose + validation
- **CO3**: React frontend with API integration (axios)
- **CO4**: Structured for Docker deployment
- **CO5**: Form validation, SEO-ready page titles, clean URLs
- **CO6**: MongoDB aggregation pipeline for price filtering
