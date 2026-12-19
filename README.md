# FriggaPulse — Incident & Service Status Tracker

Full-stack MERN application built for the Frigga Cloud Software Developer Intern assessment.

## Features
- Create, filter, search, update status (`Investigating`, `Identified`, `Resolved`), and delete incidents.
- Severity levels (`SEV1`–`SEV4`) and live open-incident counter.
- Backend validation with Mongoose + centralized Express error handling (`400`, `404`, `500`).

## Tech Stack
- MongoDB (Mongoose), Express.js, React.js (Vite), Node.js

## Architecture
- `server/`: `config/`, `models/`, `controllers/`, `routes/`, `middleware/errorHandler.js`, `app.js`, `server.js`
- `client/`: `api/incidents.js`, `components/` (`IncidentForm`, `FilterBar`, `IncidentList`), `App.jsx`

## Setup & Run
1. Backend:
   - Copy `server/.env.example` to `server/.env` and add your `MONGO_URI`.
   - Run `npm install` then `npm run dev`.
2. Frontend:
   - Copy `client/.env.example` to `client/.env`.
   - Run `npm install` then `npm run dev`.

## Screenshots / Demo
- Add screenshots and/or demo link here.

## AI Development Experience (Code0)
Document 3–5 tasks using `frigga.code0` (what it helped with, what you independently verified, and the outcome).

## Known Limitations
- No authentication/RBAC, no pagination, and no automated test suite yet.
