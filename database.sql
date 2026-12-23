-- VAALI Design and Build: complete website database.
-- Import this into your Hostinger MySQL database with phpMyAdmin (Import tab). It is safe to import twice.
-- The website also runs this file by itself when it starts, so importing by hand is optional.
--
-- In most tables "data" holds the full record as JSON, and that is what the website reads. The other columns
-- are filled from it on every save, so you can search and sort here. Make changes in the admin, not in the columns.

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

-- Enquiries from the website forms, the calculator and the admin.
CREATE TABLE IF NOT EXISTS vaali_enquiries (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  type VARCHAR(20) NULL,
  name VARCHAR(190) NULL,
  phone VARCHAR(40) NULL,
  email VARCHAR(190) NULL,
  city VARCHAR(190) NULL,
  project VARCHAR(190) NULL,
  budget VARCHAR(80) NULL,
  message TEXT NULL,
  estimate_total DECIMAL(14,2) NULL,
  quotation_id VARCHAR(60) NULL,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY created (created_at)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Status, follow-up date and private notes for an enquiry. id is the enquiry id.
CREATE TABLE IF NOT EXISTS vaali_enquiry_followups (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  status VARCHAR(20) NULL,
  follow_up DATE NULL,
  note TEXT NULL,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Customer quotations. id is the private code in the link: /q/<id>. Sections, items, payment stages and terms are in data.
CREATE TABLE IF NOT EXISTS vaali_quotations (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  number VARCHAR(40) NULL,
  stage VARCHAR(20) NULL,
  revision INT NOT NULL DEFAULT 1,
  customer VARCHAR(190) NULL,
  phone VARCHAR(40) NULL,
  email VARCHAR(190) NULL,
  property VARCHAR(190) NULL,
  city VARCHAR(190) NULL,
  project VARCHAR(190) NULL,
  subtotal DECIMAL(14,2) NULL,
  discount DECIMAL(14,2) NULL,
  gst DECIMAL(14,2) NULL,
  total DECIMAL(14,2) NULL,
  quote_date DATE NULL,
  valid_until DATE NULL,
  enquiry_id VARCHAR(60) NULL,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY number (number),
  KEY created (created_at)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- What the customer answered: accepted, or asked for changes. id is the quotation id.
CREATE TABLE IF NOT EXISTS vaali_quotation_replies (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  answer VARCHAR(20) NULL,
  name VARCHAR(190) NULL,
  message TEXT NULL,
  revision INT NULL,
  total DECIMAL(14,2) NULL,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- How often a customer opened a quotation. id is the quotation id.
CREATE TABLE IF NOT EXISTS vaali_quotation_views (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  views INT UNSIGNED NOT NULL DEFAULT 0,
  last_viewed TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Clients, vendors, contractors and other contacts.
CREATE TABLE IF NOT EXISTS vaali_contacts (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  name VARCHAR(190) NULL,
  type VARCHAR(40) NULL,
  phone VARCHAR(40) NULL,
  email VARCHAR(190) NULL,
  company VARCHAR(190) NULL,
  city VARCHAR(190) NULL,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Portfolio projects shown on the website.
CREATE TABLE IF NOT EXISTS vaali_projects (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  title VARCHAR(190) NULL,
  category VARCHAR(80) NULL,
  published TINYINT(1) NOT NULL DEFAULT 1,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Gallery photos. The image files are in the uploads folder; this keeps their links and captions.
CREATE TABLE IF NOT EXISTS vaali_gallery (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  url VARCHAR(500) NULL,
  caption VARCHAR(190) NULL,
  category VARCHAR(80) NULL,
  published TINYINT(1) NOT NULL DEFAULT 1,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Website settings, one row each: content (page text, contact details, quotation wording), pricing (rates) and flags.
CREATE TABLE IF NOT EXISTS vaali_settings (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- The running quotation number, and short-lived counters that stop spam and password guessing.
CREATE TABLE IF NOT EXISTS vaali_counters (
  id VARCHAR(190) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  value BIGINT UNSIGNED NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
