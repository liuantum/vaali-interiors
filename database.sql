-- VAALI Design and Build: website database.
-- Import this into your Hostinger MySQL database with phpMyAdmin (Import tab). It is safe to import twice.
-- The website also runs this file by itself when it starts, so importing by hand is optional.

-- Enquiries, quotations, contacts, projects, gallery, page content and rates.
-- Each row is one record: "kind" says what it is and "data" holds its details as JSON.
CREATE TABLE IF NOT EXISTS vaali_records (
  kind VARCHAR(40) NOT NULL,
  id VARCHAR(190) NOT NULL,
  data LONGTEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (kind, id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;

-- The admin account (one row, created at the first sign-in). Passwords are stored hashed, never as text.
CREATE TABLE IF NOT EXISTS vaali_admins (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  session_key CHAR(64) NOT NULL,
  reset_hash CHAR(64) NULL,
  reset_expires BIGINT NULL,
  site_url VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
