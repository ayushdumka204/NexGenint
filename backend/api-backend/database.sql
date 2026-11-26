CREATE DATABASE IF NOT EXISTS nexgen_website CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexgen_website;

CREATE TABLE IF NOT EXISTS contact_inquiries (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 inquiry_ref VARCHAR(30) NOT NULL UNIQUE,
 full_name VARCHAR(150) NOT NULL,
 email VARCHAR(190) NOT NULL,
 country_code VARCHAR(8) NOT NULL DEFAULT '+91',
 phone VARCHAR(30) NOT NULL,
 country VARCHAR(100) NULL,
 state VARCHAR(120) NULL,
 project_description TEXT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_contact_email (email),
 KEY idx_contact_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS career_applications (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 application_ref VARCHAR(30) NOT NULL UNIQUE,
 full_name VARCHAR(150) NOT NULL,
 email VARCHAR(190) NOT NULL,
 phone VARCHAR(30) NOT NULL,
 location VARCHAR(150) NULL,
 position_applied VARCHAR(150) NULL,
 experience VARCHAR(100) NULL,
 education VARCHAR(190) NULL,
 linkedin_url VARCHAR(255) NULL,
 message TEXT NULL,
 resume_path VARCHAR(255) NOT NULL,
 resume_original_name VARCHAR(255) NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_career_email (email),
 KEY idx_career_created (created_at)
) ENGINE=InnoDB;
