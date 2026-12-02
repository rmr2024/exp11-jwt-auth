# JWT-Protected Student API

Extends the Express student API with authentication. A client obtains a JSON Web Token from the login endpoint and must send it as a bearer token to access the student routes.

## Features

- `POST /login` issues a signed token that expires after one hour.
- Middleware verifies the `Authorization: Bearer <token>` header.
- `401` for a missing token and `403` for an invalid or expired token.
- Protected endpoints to list and create students.

## Technology

Node.js, Express, jsonwebtoken

## Prerequisites

Node.js 18 or later, with npm

## Getting started

```bash
npm install
node server.js
```

Example session:

```bash
TOKEN=$(curl -s -X POST http://localhost:3003/login -H "Content-Type: application/json" -d '{"username":"admin"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
curl http://localhost:3003/students -H "Authorization: Bearer $TOKEN"
```

## API reference

| Method | Path | Description |
|---|---|---|
| `POST` | `/login` | Issue a token for a username |
| `GET` | `/students` | List students (token required) |
| `POST` | `/students` | Create a student (token required) |

## Security note

The signing secret is hard-coded for demonstration. In a real deployment it must come from an environment variable, and the login endpoint must verify credentials.

## Project structure

| Path | Description |
|---|---|
| `server.js` | Express application, authentication middleware and routes |

## Context

Experiment 11 of the web technologies laboratory course.
