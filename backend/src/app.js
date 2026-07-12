// app.js — Express application setup
// This is where we configure middleware and routes

const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ─── Middleware ────────────────────────────────────────────────────────────────

// Allow cross-origin requests from the Vue frontend (running on a different port)
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

// Parse incoming JSON request bodies
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────

// All user-related routes are prefixed with /api/users
app.use('/api/users', userRoutes);

// Health check endpoint — useful for verifying the server is alive
app.get('/', (req, res) => {
  res.json({ message: 'User Management API is running 🚀' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────

// Must be registered AFTER routes — handles any errors thrown in controllers
app.use(errorHandler);

module.exports = app;
