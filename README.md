# Online Course Reservation System (MERN Stack)

A complete production-ready MERN stack application for booking and managing online courses.

## Features

**User Side:**
- User registration and JWT-based authentication
- Browse available courses
- View course details (instructor, price, available seats, schedule)
- Reserve/book a course (automatically decreases available seats)
- View my reservations dashboard
- Cancel active reservations (automatically increases available seats)

**Admin Side (Backend Ready):**
- Create, update, and delete courses
- View all registered users
- View all global reservations
- Manage course availability

## Tech Stack
- **Frontend**: React, Vite, React Router DOM, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT), bcryptjs

## Project Structure
```text
c:\Users\rit\Desktop\oose project\
├── backend/          # Node.js + Express API
├── frontend/         # React + Vite application
└── README.md         # Setup instructions
```

## Setup Instructions

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create a `.env` file based on the `.env.example`:
   ```bash
   cp .env.example .env
   ```
   *Make sure you have MongoDB running locally or replace `MONGO_URI` with your MongoDB Atlas string.*
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database with sample data (Admin user, regular user, and dummy courses):
   ```bash
   npm run seed
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:5000`.*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173` (or similar).*

## Sample Accounts (from seed data)
- **Admin**: `admin@example.com` / `password123`
- **User**: `john@example.com` / `password123`

Enjoy the application!
