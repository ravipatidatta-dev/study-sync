# StudySync

A collaborative study workspace for students: study groups, shared rooms, live chat, synced whiteboards, quick quizzes, and tutor booking.

## Live demo

**[Open StudySync](https://studysync-client-s4yg.onrender.com)**

Backend health check: https://studysync-api-s4yg.onrender.com/api/health

## Features
- Responsive React dashboard with groups, study-room workspace, quiz builder, and tutor marketplace.
- Express API with demo data, group membership checks, quiz endpoints, and conflict-safe tutor booking.
- Socket.IO rooms with validated chat and whiteboard events in the required `/socket` directory.
- Whiteboard sync between browser windows; open the same room in two tabs to try it.
- In-memory demo mode works without MongoDB. Optional MongoDB connection is supported.

## Run locally
Requirements: Node.js 18+.

```bash
npm install
npm --prefix server install
npm --prefix client install
cp server/.env.example server/.env
npm run dev
```

Open http://localhost:5173. The API runs on http://localhost:4000.

## Environment
See `server/.env.example`. Set `MONGODB_URI` to enable the MongoDB connection. The app intentionally falls back to demo in-memory data when it is not set.

## Whiteboard demo
1. Start the app.
2. Open Study Room (default room: calculus-101).
3. Open a second browser window at the same app; both windows join the same room.
4. Draw on either canvas; strokes are broadcast to all connected members in that room. Chat messages sync too.

## Project structure
- `client/` — React + Vite frontend.
- `server/` — Express API and app server.
- `socket/` — isolated Socket.IO room, chat, and whiteboard event handlers.
- `server/tests/` — booking overlap tests.

## Notes
This is a coursework-ready MVP foundation. Demo users and sample content are provided. Production deployment should add persistent user authentication, S3 credentials/storage policies, rate limiting, and a managed database before handling real student data.
