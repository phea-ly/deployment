-- ============================================================
-- schema.sql — Database and table setup
-- Run this file once before starting the backend server.
-- Usage: mysql -u root -p < database/schema.sql
-- ============================================================

-- Create the database if it doesn't already exist
CREATE DATABASE IF NOT EXISTS user_management
  CHARACTER SET utf8mb4          -- Supports all Unicode characters (including emoji)
  COLLATE utf8mb4_unicode_ci;   -- Case-insensitive sorting

-- Switch to the new database
USE user_management;

-- Create the users table
CREATE TABLE IF NOT EXISTS users (
  id        INT          NOT NULL AUTO_INCREMENT,  -- Auto-incrementing primary key
  name      VARCHAR(100) NOT NULL,                  -- Display name (required)
  email     VARCHAR(150) NOT NULL UNIQUE,           -- Must be unique across all users
  role      ENUM('admin', 'editor', 'viewer')       -- Restricted to these 3 values
            NOT NULL DEFAULT 'viewer',
  created_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,         -- Set on insert
  updated_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP
            ON UPDATE CURRENT_TIMESTAMP,            -- Auto-updated on any row change
  PRIMARY KEY (id),
  INDEX idx_email (email),                          -- Index for faster email lookups
  INDEX idx_name  (name)                            -- Index for faster name searches
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─── Seed Data ────────────────────────────────────────────────────────────────
-- Optional: Insert sample users to test with immediately
INSERT INTO users (name, email, role) VALUES
  ('Alice Johnson',  'alice@example.com',  'admin'),
  ('Bob Smith',      'bob@example.com',    'editor'),
  ('Carol White',    'carol@example.com',  'viewer'),
  ('David Brown',    'david@example.com',  'editor'),
  ('Eve Davis',      'eve@example.com',    'viewer');

-- Verify the result
SELECT * FROM users;
