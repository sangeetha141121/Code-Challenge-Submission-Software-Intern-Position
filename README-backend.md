Backend setup (Node.js + Express + MongoDB)

1. Change directory to the server folder:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Start MongoDB locally (or provide `MONGO_URI` env var).

4. Run server:

```bash
npm run dev
```

API endpoints:
- POST /api/auth/login { userId, password, role }
- GET /api/users?delay=ms
- GET /api/users/:id
- POST /api/users
- PUT /api/users/:id
- DELETE /api/users/:id

Seeded users:
- admin / admin123 (role: admin)
- user1 / user123 (role: user)
