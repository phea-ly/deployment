// services/userService.js — Business logic layer
// The service sits between the controller and the model.
// It handles validation, business rules, and error creation.
// Controllers call the service; the service calls the model.

const UserModel = require('../models/userModel');

// Allowed roles — easy to extend later
const VALID_ROLES = ['admin', 'editor', 'viewer'];

// Helper: create an error with a custom HTTP status code
const createError = (message, statusCode) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

// Helper: validate user input fields
const validateUserData = ({ name, email, role }) => {
  if (!name || name.trim().length === 0) {
    throw createError('Name is required', 400);
  }
  if (name.trim().length < 2) {
    throw createError('Name must be at least 2 characters', 400);
  }
  if (!email || email.trim().length === 0) {
    throw createError('Email is required', 400);
  }
  // Simple email format check using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw createError('Email format is invalid', 400);
  }
  if (!role || !VALID_ROLES.includes(role)) {
    throw createError(`Role must be one of: ${VALID_ROLES.join(', ')}`, 400);
  }
};

const UserService = {

  async getAllUsers({ search, page, limit }) {
    const result = await UserModel.findAll({ search, page, limit });

    // Calculate pagination metadata for the frontend
    const totalPages = Math.ceil(result.total / limit);

    return {
      users: result.users,
      pagination: {
        total: result.total,
        page: Number(page),
        limit: Number(limit),
        totalPages,
      },
    };
  },

  async getUserById(id) {
    const user = await UserModel.findById(id);
    if (!user) {
      throw createError(`User with ID ${id} not found`, 404);
    }
    return user;
  },

  async createUser(data) {
    const { name, email, role } = data;

    // Validate the incoming data
    validateUserData({ name, email, role });

    // Check for duplicate email
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      throw createError('A user with this email already exists', 409);
    }

    return UserModel.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
    });
  },

  async updateUser(id, data) {
    const { name, email, role } = data;

    // Make sure the user exists before updating
    await this.getUserById(id);

    // Validate the incoming data
    validateUserData({ name, email, role });

    // Check for duplicate email, but exclude the current user
    const existing = await UserModel.findByEmail(email, id);
    if (existing) {
      throw createError('A user with this email already exists', 409);
    }

    return UserModel.update(id, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
    });
  },

  async deleteUser(id) {
    // Make sure the user exists before deleting
    await this.getUserById(id);

    const deleted = await UserModel.remove(id);
    if (!deleted) {
      throw createError('Failed to delete user', 500);
    }
    return { message: `User ${id} deleted successfully` };
  },

};

module.exports = UserService;
