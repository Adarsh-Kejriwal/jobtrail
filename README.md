# JobTrail
A MERN app for job seekers who lose track of where they applied and what happened next.

## Features
- Add, edit and delete applications
- Update status (Applied, Interview, Offer, Rejected) from the list
- Search by company or role, filter by status
- Validation in the browser and on the server, with readable error messages

## Technologies
MongoDB, Mongoose, Express, React, Vite, Node.js (20.6+), Node test runner

## Architecture
React (client) → `/api` via Vite proxy → Express routes → Mongoose model → MongoDB
- `client/src`: `App.jsx` (state), `api.js` (HTTP), `components/`
- `server/src`: `models/`, `routes/`, `middleware/`, `app.js`, `server.js`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications?q=&status=` | List and filter |
| POST | `/api/applications` | Create |
| PATCH | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## Setup and run
Needs a local MongoDB or a MongoDB Atlas connection string.

    cd server && npm install && cp .env.example .env   # set MONGODB_URI
    npm run dev
    # second terminal
    cd client && npm install && npm run dev            # http://localhost:5173

## Testing
`cd server && npm test` covers validation, malformed JSON and invalid ids. It does not touch a database.

Manual checklist:
- [ ] Add, then refresh: the record persists
- [ ] Edit, change status, delete
- [ ] Search and filter together
- [ ] Stop the API: an error message appears

## Known limitations
- No login: everyone using the server shares one list
- No pagination
- No automated database or UI tests
- Development setup only (the server does not serve the built client)

## Screenshots
_TODO: add screenshots of the list, the form and a validation error._

## AI development experience
Claude (Anthropic) generated the initial code and documentation.

### Code0 activities
_TODO: fill in only after doing each one._

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| 1. | | | |
| 2. | | | |
| 3. | | | |
