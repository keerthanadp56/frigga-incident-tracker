```markdown
# FriggaPulse — Incident & Service Status Tracker

Full-stack MERN application built for the **Frigga Cloud Software Developer Intern** technical assessment. It helps engineering teams log, search, filter, update, and resolve service incidents with severity levels (`SEV1`–`SEV4`) and a live open-incident counter.

## Features
- Create new incidents with `title`, `service`, `severity` (`SEV1`–`SEV4`), `status`, and `description`.
- Live open-incident counter in the header (`HeroHeader`) excluding `Resolved` incidents.
- Search incidents by keyword (`q`) and filter by `status` and `severity`.
- Inline status updates (`PATCH /api/incidents/:id`) and deletion (`DELETE /api/incidents/:id`).
- Mongoose schema validation, `ObjectId` format checks, regex-escaped search queries, and centralized Express error handling (`400`, `404`, `500`).

## Tech Stack
- **Frontend:** React 19, Vite 6, native `fetch` API, custom CSS (`src/styles.css`)
- **Backend:** Node.js, Express 4, Mongoose 8, CORS, `dotenv`, `nodemon`
- **Database:** MongoDB Atlas (with fallback URI support)

## Application Architecture
- **Backend (`server/`):**
  - `server.js` — loads environment variables, connects to MongoDB (primary + optional fallback URI), and starts the server.
  - `src/app.js` — configures CORS (`CLIENT_ORIGIN`), `100kb` JSON body limit, `/api/health`, `/api/incidents`, 404 fallback, and centralized error middleware.
  - `src/config/db.js` — Mongoose connection helper.
  - `src/models/Incident.js` — Mongoose schema with trimming, length limits, timestamps, and enum validation.
  - `src/controllers/incidentController.js` — CRUD handlers, filtering/search, `ObjectId` validation, and allowlisted field updates.
  - `src/routes/incidentRoutes.js` — REST endpoints (`GET`, `POST`, `PATCH`, `DELETE`).
  - `src/middleware/errorHandler.js` — maps `ValidationError` and `CastError` to `400` and masks unexpected `500` errors.
- **Frontend (`client/`):**
  - `src/main.jsx` & `src/App.jsx` — entry point and main incident dashboard state/workflows.
  - `src/api/incidents.js` — REST API wrapper configured via `VITE_API_URL`.
  - `src/components/` — `HeroHeader.jsx`, `IncidentForm.jsx`, `FilterBar.jsx`, `IncidentList.jsx`, and `SeveritySymbol.jsx`.

## Setup & Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/keerthanadp56/frigga-incident-tracker.git 
   cd frigga-incident-tracker

```

2. Backend setup:
```bash
cd server
npm install
cp .env.example .env

```


Add your `MONGO_URI`, `PORT` (default `5000`), and `CLIENT_ORIGIN` (default `http://localhost:5173`) in `server/.env`.
3. Frontend setup:
```bash
cd ../client
npm install
cp .env.example .env

```



## Running the Application

1. Start the backend server:
```bash
cd server
npm run dev

```


2. Start the frontend dev server (in a second terminal):
```bash
cd client
npm run dev

```


Open `http://localhost:5173` in your browser and check API health at `http://localhost:5000/api/health`.

## Screenshot
![FriggaPulse Dashboard](1-dashboard.png)

## AI Development Experience (frigga.code0)

Used the Code0 VS Code extension (`frigga.code0`) during development and independently verified every generated piece before keeping it:

1. **Backend CRUD & Error Handling:** Used Code0 to draft the Express router, controller, and `errorHandler.js`; independently tested `ObjectId` checks, `runValidators: true`, and `400`/`404`/`500` responses against the running API.
2. **Mongoose Schema & Safe Search:** Used Code0 to structure `Incident.js` and `q` regex filtering; independently verified required fields, enum rules, length bounds, and regex metacharacter escaping.
3. **Frontend Components & SVG Badges:** Used Code0 to create `HeroHeader`, `IncidentList`, and `SeveritySymbol` SVGs; independently verified layout, accessibility attributes, and the live active-incident counter.
4. **API Client & Database Startup:** Used Code0 to write `incidents.js` and fallback DB connection handling in `server.js`; independently reviewed error formatting and Atlas IP-whitelist failure behavior.

## Known Limitations

1. **Status option drift:** `App.jsx` and `IncidentList.jsx` expose `Monitoring` in dropdowns, whereas `Incident.js` only allows `Investigating`, `Identified`, and `Resolved` (sending `Monitoring` returns `400 Validation failed`).
2. **`VITE_API_URL` & client wiring:** `App.jsx` calls `fetch` directly against `${API_BASE}/api/incidents` instead of importing `src/api/incidents.js`, and `.env.example` sets `VITE_API_URL=http://localhost:5000/api`.
3. **No authentication/RBAC, pagination, or automated test suite** yet.

```

*(Note: Just make sure `1-dashboard.png` matches the exact filename of the PNG you uploaded to your GitHub repo root.)*

```
