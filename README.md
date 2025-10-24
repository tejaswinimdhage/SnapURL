
# SnapURL - URL Shortener

A full-stack MERN application for shortening URLs, built with user authentication, a personal dashboard, and light/dark mode.

## Features

  - ✨ **JWT Authentication**: Secure user registration and login.
  - 🔗 **URL Shortening**: Convert long URLs to short, unique `nanoid`-based links.
  - 📈 **User Dashboard**: View, manage, and track statistics for *your* personal links.
  - 👁️ **Visit Tracking**: Count clicks for each shortened URL.
  - ➡️ **Redirect Service**: Fast and reliable redirection to the original URL.
  - 🎨 **Theme Toggle**: Light and Dark mode support, with user's preference saved in local storage.
  - 📱 **Responsive Design**: Modern UI built with React and Tailwind CSS.

## Tech Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, Zustand (State Management), React Router, Tailwind CSS, Axios, `jwt-decode` |
| **Backend** | Node.js, Express, MongoDB (Mongoose), JSON Web Token (JWT), `bcryptjs`, `express-validator`, `nanoid` |

## Prerequisites

  - Node.js (v16 or higher)
  - MongoDB (local installation or MongoDB Atlas)
  - npm or yarn

## Installation & Setup

### 1\. Clone the Repository

```bash
git clone https://github.com/tejaswinimdhage/SnapURL.git
cd snapurl
```

### 2\. Install Backend Dependencies

Navigate to the `backend` folder and install its dependencies.

```bash
cd backend
npm install
```

### 3\. Install Frontend Dependencies

Navigate to the `frontend` folder and install its dependencies.

```bash
cd ../frontend
npm install
```

-----

## Environment Configuration

This is the most important step. The backend requires environment variables to connect to the database and manage security.

1.  Go to the `backend` folder.
2.  Create a new file named `.env`.
3.  Copy and paste the following, filling in your own values.

<!-- end list -->

```.env
# --- Database ---
# Your MongoDB connection string (local or from Atlas)
MONGODB_URI=mongodb://localhost:27017/snapurl

# --- Server ---
# Port for the backend server
PORT=5000

# Base URL of the backend (for generating the short URL response)
BASE_URL=http://localhost:5000

# --- Security ---
# A strong, random string for signing JWTs.
# Generate one here: https://www.random.org/strings/
JWT_SECRET=YOUR_SUPER_STRONG_RANDOM_SECRET_KEY
```

**Note:** The frontend app (running on `localhost:5173`) is already configured to talk to the backend on `localhost:5000`.

-----

## Running the Application

You will need two separate terminals to run both the backend and frontend servers.

### 1\. Start Backend Server

```bash
# From the 'backend' directory
npm run dev
```

The backend server will run on `http://localhost:5000`.

### 2\. Start Frontend Server

```bash
# In a new terminal, from the 'frontend' directory
npm run dev
```

The frontend application will run on `http://localhost:5173`.

-----

## Usage

1.  Open `http://localhost:5173` in your browser.
2.  **Register** for a new account or **Login** with an existing one.
3.  You will be redirected to your personal dashboard.
4.  Navigate to the **Shortener** page (or use the form on the landing page) to create a new short link.
5.  All your created links and their visit stats will appear on your **Dashboard**.

## API Endpoints

### Public Routes

  - `POST /api/auth/register` - Register a new user.
  - `POST /api/auth/login` - Log in a user and receive a JWT.
  - `GET /:shortcode` - Redirect to the original URL.
  - `GET /health` - Health check for the server.

### Protected Routes (Requires `x-auth-token` header)

  - `POST /api/shorten` - Create a new shortened URL linked to your account.
  - `GET /api/urls` - Get all URLs created by the currently logged-in user.