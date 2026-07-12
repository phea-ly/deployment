// controllers/userController.js — Request/Response layer
// Controllers receive the HTTP request, call the service, and send back the response.
// They should NOT contain business logic — keep them thin.
// If anything throws, next(err) passes it to the global error handler.

const UserService = require('../services/userService');

const UserController = {

  // GET /api/users?search=&page=1&limit=10
  async getAll(req, res, next) {
    try {
      const { search = '', page = 1, limit = 10 } = req.query;

      const result = await UserService.getAllUsers({ search, page, limit });

      res.json({
        success: true,
        data: result.users,
        pagination: result.pagination,
      });
    } catch (err) {
      next(err); // Pass error to global error handler
    }
  },

  // GET /api/users/:id
  async getById(req, res, next) {
    try {
      const user = await UserService.getUserById(req.params.id);

      res.json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },

  // POST /api/users
  async create(req, res, next) {
    try {
      const user = await UserService.createUser(req.body);

      // 201 Created is the correct status for successful resource creation
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: user,
      });
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/users/:id
  async update(req, res, next) {
    try {
      const user = await UserService.updateUser(req.params.id, req.body);

      res.json({
        success: true,
        message: 'User updated successfully',
        data: user,
      });
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/users/:id
  async remove(req, res, next) {
    try {
      const result = await UserService.deleteUser(req.params.id);

      res.json({ success: true, message: result.message });
    } catch (err) {
      next(err);
    }
  },

};

module.exports = UserController;
