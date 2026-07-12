// config/db.js — Database connection pool
// We use a connection pool instead of a single connection for better performance.
// A pool keeps multiple connections open and reuses them across requests.

const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,         // e.g. 'localhost'
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,         // e.g. 'root'
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,     // e.g. 'user_management'
  waitForConnections: true,          // Wait when all connections are busy
  connectionLimit: 10,               // Max 10 simultaneous connections
  queueLimit: 0,                     // Unlimited queue
});

// Test the connection when the app starts
pool.getConnection()
  .then(connection => {
    console.log('✅ MySQL connected successfully');
    connection.release(); // Always release the connection back to the pool
  })
  .catch(err => {
    console.error('❌ MySQL connection failed:', err.message);
    process.exit(1); // Stop the server if DB can't connect
  });

module.exports = pool;
