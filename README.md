# 🧊 TheCubeFactory Authentication Platform

A modern, robust, full-stack authentication system built with a premium split-screen UI aesthetic. This platform supports both traditional email/password registration with strict security protocols and a seamless seamless single-click Google OAuth 2.0 integration. 

## ✨ Features

- **Split-Screen UI:** A sleek, premium desktop aesthetic prioritizing typography and negative space, styled completely with zero-dependency Vanilla CSS.
- **Traditional Auth:** Custom JWT-based stateless session management with hashed passwords (bcrypt).
- **Google OAuth 2.0 Integration:** Robust third-party authentication linking automatically to our internal MongoDB data structure.
- **Protected Routing:** Secure React frontend routes wrapping sensitive pages like user dashboards.
- **Ready for Deployment:** Engineered specifically to be hosted on free-tier platforms like Vercel (Frontend) and Render (Backend).

## 🛠️ Tech Stack

### Frontend (Client)
- **Framework:** React + Vite
- **Styling:** Custom Vanilla CSS (Glassmorphism & Flexbox Layouts)
- **Routing:** React Router v6
- **State Management:** React Context API
- **OAuth:** `@react-oauth/google`

### Backend (Server)
- **Environment:** Node.js
- **Framework:** Express.js
- **Security:** `bcrypt` for hashing, `jsonwebtoken` for issuing stateless auth tokens.
- **OAuth:** `google-auth-library` to securely verify tokens sent from the frontend.

### Database
- **Engine:** MongoDB (hosted on Atlas)
- **ODM:** Mongoose (enforcing strict User schema validations)

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
Make sure you have Node.js installed, as well as a MongoDB Atlas cluster.

### 1. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file inside the `/backend` folder with the following keys:
```env
PORT=5000
MONGO_URI=your_mongodb_cluster_string_here
JWT_SECRET=any_random_secure_string
GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Start the API:
```bash
node server.js
```

### 2. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

To configure external connection URLs, you can optionally create a `.env` file in the `/frontend` directory:
```env
VITE_API_URL=http://localhost:5000
```
Start the React application:
```bash
npm run dev
```

## 🌐 Deployment Notes
- **Frontend**: Connect your GitHub repository to Vercel, ensuring the "Root Directory" is set to `frontend`.
- **Backend**: Connect your GitHub repository to Render, setting the "Root Directory" to `backend` and adding all `.env` variables into the Render dashboard natively.

<br>
<p align="center">
  <i>Simplicity is the ultimate sophistication.</i>
  <br>
  <b>Made by Sanskar Tandel</b>
</p>
