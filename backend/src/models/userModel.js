// models/userModel.js — Raw SQL queries (the data layer)
// The model is responsible ONLY for talking to the database.
// It does not contain business logic — that belongs in the service.

const db = require('../config/db');

const UserModel = {

  // Fetch all users with optional search (name or email) and pagination
  async findAll({ search = '', page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const searchPattern = `%${search}%`;

    // Count total matching rows (for pagination metadata)
    const [countRows] = await db.query(
      `SELECT COUNT(*) AS total FROM users
       WHERE name LIKE ? OR email LIKE ?`,
      [searchPattern, searchPattern]
    );
    const total = countRows[0].total;

    // Fetch the actual page of data
    const [rows] = await db.query(
      `SELECT * FROM users
       WHERE name LIKE ? OR email LIKE ?
       ORDER BY id DESC
       LIMIT ? OFFSET ?`,
      [searchPattern, searchPattern, Number(limit), Number(offset)]
    );

    return { users: rows, total };
  },

  // Find a single user by their ID
  async findById(id) {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    return rows[0]; // Returns undefined if not found
  },

  // Find a user by email (used to check for duplicate emails)
  async findByEmail(email, excludeId = null) {
    let query = 'SELECT * FROM users WHERE email = ?';
    const params = [email];

    // When updating, exclude the current user from the duplicate check
    if (excludeId) {
      query += ' AND id != ?';
      params.push(excludeId);
    }

    const [rows] = await db.query(query, params);
    return rows[0];
  },

  // Insert a new user row
  async create({ name, email, role }) {
    const [result] = await db.query(
      'INSERT INTO users (name, email, role) VALUES (?, ?, ?)',
      [name, email, role]
    );
    // Return the newly created user
    return this.findById(result.insertId);
  },

  // Update an existing user row by ID
  async update(id, { name, email, role }) {
    await db.query(
      'UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?',
      [name, email, role, id]
    );
    return this.findById(id);
  },

  // Delete a user row by ID
  async remove(id) {
    const [result] = await db.query(
      'DELETE FROM users WHERE id = ?',
      [id]
    );
    // affectedRows tells us if a row was actually deleted
    return result.affectedRows > 0;
  },

};

module.exports = UserModel;
