// routes/userRoutes.js — URL routing
// Maps HTTP method + URL path to the correct controller function.
// This file is the "table of contents" for your API endpoints.

const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

// GET    /api/users          → list all users (supports ?search=&page=&limit=)
// POST   /api/users          → create a new user
router.route('/')
  .get(UserController.getAll)
  .post(UserController.create);

// GET    /api/users/:id      → get a single user
// PUT    /api/users/:id      → update a user
// DELETE /api/users/:id      → delete a user
router.route('/:id')
  .get(UserController.getById)
  .put(UserController.update)
  .delete(UserController.remove);

module.exports = router;
