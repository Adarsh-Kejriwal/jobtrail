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
`cd server && npm test` covers validation, malformed JSON, invalid ids, and create, update and delete against a separate test database. The database tests need MongoDB and a test connection setting.

Manual checklist:
- [ ] Add, then refresh: the record persists
- [ ] Edit, change status, delete
- [ ] Search and filter together
- [ ] Stop the API: an error message appears

## Known limitations
- No login: everyone using the server shares one list
- No pagination
- No automated UI tests
- Development setup only (the server does not serve the built client)

## Screenshots
![Application list and form](screenshots/app.png)
![Error message](screenshots/error.png)

## AI development experience
Claude (Anthropic) generated the initial code and documentation, and helped me review Code0's answers. I used the Code0 VS Code extension, connected through OpenRouter, for the activities below.

### Code0 activities
| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Traced a status change | Mapped the path from the React dropdown to MongoDB. A follow-up question was needed to explain the list reload | Changed a status in the running app and confirmed the list updated | Understood the flow. Code0's explanation left out the 250 ms delay before reloading |
| Added database tests | Planned and added create, update and delete tests with a separate test database | Reviewed the plan and found a delete check using a missing route and a test database setting that would not load. Ran `npm test` | Database tests added, and `npm test` passes |
| Explained validation and error handling | Described the checks in the schema and routes, and how errors reach the screen | Read the named files, then stopped the server and saw an error message | Understood where input is validated and how failures are shown |
