# Hospital Management System

A beginner-friendly full-stack Hospital Management System built with React, Tailwind CSS, Node.js, Express, MongoDB, JWT authentication, Swagger API docs, and Recharts.

## Folder Structure

```text
hospital-management-system/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
      validations/
      app.js
      server.js
    .env.example
    package.json
  frontend/
    src/
      components/
      context/
      data/
      pages/
      services/
      utils/
      App.jsx
      main.jsx
    .env.example
    package.json
  README.md
```

## Features

- Register and login with JWT authentication
- Password hashing with bcrypt
- Role-based dashboards for Admin, Doctor, and Patient
- Admin doctor and patient management
- Appointment booking, history, assignment, and status updates
- Patient profile updates
- Dashboard analytics with charts
- Express MVC backend with validation and centralized error handling
- Swagger documentation at `/api/docs`

## Prerequisites

- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Step-by-Step Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Update `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/hospital_management
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

4. Update `frontend/.env` if your backend URL is different:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

5. Start the full app:

```bash
npm run dev
```

6. Open:

- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:5000/health`
- Swagger docs: `http://localhost:5000/api/docs`

## First Users

Use the Register page to create users. Choose the correct role:

- `Admin` can manage doctors, patients, and all appointments.
- `Doctor` can view assigned appointments and update appointment status.
- `Patient` can book appointments, view history, and update profile.

When a doctor or patient registers, the backend automatically creates the matching profile document.

## Backend Scripts

```bash
cd backend
npm run dev
npm start
```

## Frontend Scripts

```bash
cd frontend
npm run dev
npm run build
npm run preview
```

## API Overview

Main route groups:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/admin/analytics`
- `GET /api/doctors`
- `GET /api/patients`
- `GET /api/appointments`
- `POST /api/appointments`
- `PATCH /api/appointments/:id/status`

See Swagger at `/api/docs` for request bodies and responses.
