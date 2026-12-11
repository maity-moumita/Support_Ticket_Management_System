# Support_Ticket_Management_System
# TicketFlow

TicketFlow is a support ticket manager built with the MERN stack (MongoDB, Express, React and Node).

## Built with

**Frontend:** React, JavaScript, CSS, and the Fetch API

**Backend:** Node.js, Express, REST APIs, JSON Web Tokens and bcrypt

**Database:** MongoDB with Mongoose

## How the project is organized

```text
ticketflow-mern/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Getting it running

### 1. Get the code

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ticketflow-mern
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Next, create a `.env` file (`.env.example` shows you the format) and fill in your own values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Then start the server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Set up the frontend

Open a second terminal, then:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` folder so the app knows where the API lives:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the dev server:

```bash
npm run dev
```

Vite will print the address when it's ready. It's usually `http://localhost:5173`.

## API reference

### Authentication

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/auth/login` | Logs a user in |

### Tickets

Every ticket endpoint needs a valid token, so log in first.

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/tickets` | Creates a ticket |
| GET | `/api/tickets` | Returns all tickets |
| GET | `/api/tickets/:id` | Returns one ticket's details |
| PUT | `/api/tickets/:id` | Updates a ticket |
| DELETE | `/api/tickets/:id` | Deletes a ticket |

## Trying it out

A test user already exists in the database so you can log in without signing up.


## How authentication works

When you log in successfully, the server sends back a token. The frontend attaches that token to every protected request it makes. Without it, ticket operations are off limits.


## Quick start checklist

The backend and frontend run separately, so you'll need both going:

1. Start the Express backend.
2. Start the React frontend.
3. Open the frontend URL in your browser.
4. Sign in with the test user.
5. Start managing tickets from the dashboard.

## Submitted By

**Moumita Maity**

