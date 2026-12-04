# Nexora Backend

Node.js and Express.js backend foundation for Nexora.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Middleware:** `helmet`, `cors`, `morgan`, `express.json`
- **Environment:** `dotenv`
- **Dev Server:** `nodemon`

## Project Structure

```text
nexora-backend/
├── src/
│   ├── config/
│   ├── controllers/
│   │   └── health.controller.js
│   ├── middleware/
│   │   └── error.middleware.js
│   ├── modules/
│   │   └── health/
│   │       └── health.routes.js
│   ├── routes/
│   │   └── index.js
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── tests/
├── docs/
│   └── day1-implementation.md
├── bruno/
├── .env
├── .env.example
├── .gitignore
└── package.json
```

## Setup & Running

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Configure environment variables in `.env` (see `.env.example`):
   ```env
   NODE_ENV=development
   PORT=5000
   API_PREFIX=/api/v1
   ```
3. Start the development server:
   ```powershell
   npm run dev
   ```
   Or start in production mode:
   ```powershell
   npm start
   ```

## API Endpoints

| Method | Endpoint | Expected Status | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | `200 OK` | Returns service health, environment, and timestamp |
| `GET` | `/api/v1/unknown` | `404 Not Found` | Returns JSON 404 error for unknown endpoints |
