import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import express from 'express';
import cors from 'cors';
import http from 'node:http';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import { registerStudySockets } from '../../socket/index.js';
import { groups, quizzes, tutors, bookings } from './store.js';
import { hasBookingConflict } from './utils/booking.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'demo' }));
app.get('/api/groups', (_req, res) => res.json(groups));
app.post('/api/groups', (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ message: 'Group name is required.' });
  const group = { id: randomUUID(), name, subject: req.body.subject || 'General', members: 1, progress: 0, nextSession: 'Plan your first session' };
  groups.unshift(group);
  res.status(201).json(group);
});
app.get('/api/quizzes', (_req, res) => res.json(quizzes));
app.post('/api/quizzes', (req, res) => {
  const title = String(req.body.title || '').trim();
  if (!title) return res.status(400).json({ message: 'Quiz title is required.' });
  const quiz = { id: randomUUID(), title, subject: req.body.subject || 'General', questions: Array.isArray(req.body.questions) ? req.body.questions : [], plays: 0 };
  quizzes.unshift(quiz);
  res.status(201).json(quiz);
});
app.get('/api/tutors', (_req, res) => res.json(tutors));
app.post('/api/bookings', (req, res) => {
  const { tutorId, studentId = 'demo-student', start, end } = req.body;
  const startDate = new Date(start), endDate = new Date(end);
  if (!tutorId || Number.isNaN(+startDate) || Number.isNaN(+endDate) || endDate <= startDate) {
    return res.status(400).json({ message: 'Choose a tutor and a valid time range.' });
  }
  if (!tutors.some(tutor => tutor.id === tutorId)) return res.status(404).json({ message: 'Tutor not found.' });
  if (hasBookingConflict(bookings, tutorId, startDate, endDate)) {
    return res.status(409).json({ message: 'That tutor already has a booking during this time.' });
  }
  const booking = { id: randomUUID(), tutorId, studentId, start: startDate.toISOString(), end: endDate.toISOString() };
  bookings.push(booking);
  res.status(201).json(booking);
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_ORIGIN || '*' } });
registerStudySockets(io);

const port = Number(process.env.PORT || 4000);
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).catch(err => console.error('MongoDB connection failed; continuing in demo mode:', err.message));
}
server.listen(port, () => console.log(`StudySync API listening on http://localhost:${port}`));
