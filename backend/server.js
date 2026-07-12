// server.js — Entry point of the application
// This file starts the HTTP server on the port defined in .env

const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
  console.log(`📋 API docs: http://localhost:${PORT}/api/users`);
});
