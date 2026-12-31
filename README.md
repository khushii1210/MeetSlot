# MeetSlot

An appointment booking app, similar to Calendly, with two roles: **customer** and **provider**.

This is a learning project built with the MERN stack. It is a **work in progress**: only the backend has been started.

## Built so far

- Register and login with JWT
- Password hashing with bcrypt
- Protected routes and role checks
- Providers can create their business profile

## Planned

- Appointment types, working hours, breaks and holidays
- Available slots, booking, rescheduling and cancelling
- Protection against double booking
- React and Tailwind frontend
- Deployment

## Tech stack

Node.js, Express, MongoDB, Mongoose, JSON Web Tokens, bcryptjs

## Run it locally

You need Node.js 20.19 or newer and a MongoDB database.

1. Install the packages:

   ```
   cd server
   npm install
   ```

2. Create `server/.env`:

   ```
   PORT=5001
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=a_long_random_string
   ```

3. Start the server:

   ```
   npm run dev
   ```

## API

| Method | Address | Who can use it | What it does |
|---|---|---|---|
| GET | `/api/health` | Anyone | Check that the server is running |
| POST | `/api/auth/register` | Anyone | Create an account |
| POST | `/api/auth/login` | Anyone | Get a token |
| GET | `/api/auth/me` | Logged-in users | See your own account |
| POST | `/api/providers/profile` | Providers | Create your business profile |

Protected addresses need the header `Authorization: Bearer <token>`.
