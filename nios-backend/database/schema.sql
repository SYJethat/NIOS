-- NIOS Full-Stack Portal MySQL Schema
-- Compatible with XAMPP MySQL / MariaDB (utf8mb4)

CREATE DATABASE IF NOT EXISTS nios_portal
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nios_portal;

-- 1. Homepage & Navigation
CREATE TABLE IF NOT EXISTS hero_slides (
  id VARCHAR(64) PRIMARY KEY,
  badge VARCHAR(160) NOT NULL,
  title VARCHAR(512) NOT NULL,
  title_hi VARCHAR(512) NOT NULL DEFAULT '',
  subtitle TEXT NOT NULL,
  image_url VARCHAR(512) NOT NULL,
  image_alt VARCHAR(255) NOT NULL DEFAULT '',
  primary_cta_label VARCHAR(120) NOT NULL,
  primary_cta_href VARCHAR(512) NOT NULL,
  secondary_cta_label VARCHAR(120) NOT NULL DEFAULT '',
  secondary_cta_href VARCHAR(512) NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quick_access_items (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description VARCHAR(512) NOT NULL DEFAULT '',
  href VARCHAR(512) NOT NULL,
  external TINYINT(1) NOT NULL DEFAULT 0,
  icon VARCHAR(64) NOT NULL DEFAULT 'Globe',
  accent VARCHAR(32) NOT NULL DEFAULT 'navy',
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS whats_new_items (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(512) NOT NULL,
  category VARCHAR(120) NOT NULL DEFAULT 'Announcement',
  date_label VARCHAR(80) NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_url VARCHAR(512) NOT NULL DEFAULT '',
  href VARCHAR(512) NOT NULL DEFAULT '',
  external TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS calendar_holidays (
  id INT AUTO_INCREMENT PRIMARY KEY,
  holiday_date DATE NOT NULL,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL DEFAULT 'Gazetted Holiday',
  year INT NOT NULL DEFAULT 2026,
  UNIQUE KEY uq_holiday (holiday_date, title)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS navigation_items (
  id VARCHAR(64) PRIMARY KEY,
  label VARCHAR(160) NOT NULL,
  label_hi VARCHAR(160) NOT NULL DEFAULT '',
  href VARCHAR(512) NOT NULL,
  groups_json LONGTEXT NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS navigation_links (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nav_item_id VARCHAR(64) NOT NULL,
  group_title VARCHAR(160) NOT NULL,
  label VARCHAR(255) NOT NULL,
  href VARCHAR(512) NOT NULL,
  description VARCHAR(512) NOT NULL DEFAULT '',
  external TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  INDEX idx_nav_item (nav_item_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS official_portals (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  subtitle VARCHAR(512) NOT NULL DEFAULT '',
  url VARCHAR(512) NOT NULL,
  category ENUM('Web Portals', 'Social Media', 'Android Apps', 'Government') NOT NULL DEFAULT 'Web Portals',
  extra_url VARCHAR(512) NULL,
  extra_label VARCHAR(120) NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Notifications, Circulars, Tenders & Vacancies
CREATE TABLE IF NOT EXISTS notifications (
  id VARCHAR(64) PRIMARY KEY,
  title TEXT NOT NULL,
  category ENUM('Notification', 'Circular', 'Recruitment', 'Tender', 'Admission', 'Examination', 'TMA', 'Fake Website') NOT NULL DEFAULT 'Notification',
  published_date VARCHAR(64) NOT NULL DEFAULT '',
  year VARCHAR(16) NOT NULL DEFAULT '2026',
  department VARCHAR(160) NOT NULL DEFAULT 'Administration',
  href VARCHAR(512) NOT NULL,
  is_new TINYINT(1) NOT NULL DEFAULT 0,
  is_archived TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_notif_cat (category),
  INDEX idx_notif_arch (is_archived)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS vacancies (
  id VARCHAR(64) PRIMARY KEY,
  title TEXT NOT NULL,
  category VARCHAR(120) NOT NULL,
  href VARCHAR(512) NOT NULL,
  doc_type ENUM('Portal', 'PDF') NOT NULL DEFAULT 'PDF',
  is_new TINYINT(1) NOT NULL DEFAULT 0,
  year VARCHAR(16) NOT NULL DEFAULT '2026',
  is_archive TINYINT(1) NOT NULL DEFAULT 0,
  sub_links_json LONGTEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_vac_cat (category),
  INDEX idx_vac_arch (is_archive, year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS vacancy_post_matrices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  group_key VARCHAR(80) NOT NULL,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255) NOT NULL DEFAULT '',
  sno VARCHAR(32) NOT NULL,
  post_name VARCHAR(255) NOT NULL,
  pay_level VARCHAR(160) NOT NULL DEFAULT '',
  num_posts VARCHAR(80) NOT NULL DEFAULT '',
  post_group VARCHAR(64) NOT NULL DEFAULT '',
  reservation_category VARCHAR(64) NOT NULL DEFAULT '',
  department VARCHAR(160) NOT NULL DEFAULT '',
  UNIQUE KEY uq_post_row (group_key, sno, post_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Academics, Study Materials, TMA & Exams
CREATE TABLE IF NOT EXISTS programmes (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  code VARCHAR(80) NOT NULL,
  title VARCHAR(255) NOT NULL,
  title_hi VARCHAR(255) NOT NULL DEFAULT '',
  level VARCHAR(160) NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  highlights_json LONGTEXT NOT NULL,
  image_url VARCHAR(512) NOT NULL,
  href VARCHAR(512) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS academic_pages (
  slug VARCHAR(120) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT NOT NULL,
  content_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS course_materials (
  id VARCHAR(80) PRIMARY KEY,
  level VARCHAR(80) NOT NULL,
  subject_code VARCHAR(32) NOT NULL DEFAULT '',
  subject_name VARCHAR(255) NOT NULL,
  medium VARCHAR(120) NOT NULL DEFAULT 'English / Hindi',
  pdf_url VARCHAR(512) NOT NULL DEFAULT '',
  video_url VARCHAR(512) NOT NULL DEFAULT '',
  sign_lang_url VARCHAR(512) NOT NULL DEFAULT '',
  extra_json LONGTEXT NULL,
  INDEX idx_cm_level (level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tma_subjects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  level ENUM('Secondary', 'Sr. Secondary') NOT NULL,
  code VARCHAR(32) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  pdf_url VARCHAR(512) NOT NULL,
  session_year VARCHAR(32) NOT NULL DEFAULT '2026-27',
  UNIQUE KEY uq_tma_subj (level, code, session_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tma_regional_packs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  level VARCHAR(64) NOT NULL,
  language VARCHAR(80) NOT NULL,
  label VARCHAR(255) NOT NULL,
  file_url VARCHAR(512) NOT NULL,
  file_type ENUM('ZIP', 'PDF') NOT NULL DEFAULT 'PDF',
  UNIQUE KEY uq_tma_reg (level, language, label)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS exam_results_links (
  id INT AUTO_INCREMENT PRIMARY KEY,
  section_type ENUM('result', 'datesheet', 'notification') NOT NULL,
  title TEXT NOT NULL,
  href VARCHAR(512) NOT NULL,
  date_label VARCHAR(120) NULL,
  is_new TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_exam_link (section_type, title(180))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. About, Departments, Staff, RTI, Awards & Stories
CREATE TABLE IF NOT EXISTS about_pages (
  slug VARCHAR(120) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT NOT NULL,
  content_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS departments (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  name_hi VARCHAR(255) NOT NULL DEFAULT '',
  slug VARCHAR(120) NOT NULL UNIQUE,
  head VARCHAR(160) NOT NULL,
  description TEXT NOT NULL,
  functions_json LONGTEXT NOT NULL,
  contact_email VARCHAR(160) NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS staff_directory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sno VARCHAR(32) NOT NULL DEFAULT '',
  name VARCHAR(255) NOT NULL,
  designation VARCHAR(255) NOT NULL DEFAULT '',
  department VARCHAR(255) NOT NULL DEFAULT '',
  email VARCHAR(160) NOT NULL DEFAULT '',
  phone VARCHAR(80) NOT NULL DEFAULT '',
  staff_type ENUM('regular', 'academic_brief', 'hq_officer', 'ask_teacher') NOT NULL DEFAULT 'regular',
  UNIQUE KEY uq_staff (staff_type, sno, name, department)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS faculty_profiles (
  slug VARCHAR(120) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  designation VARCHAR(255) NOT NULL DEFAULT '',
  department VARCHAR(255) NOT NULL DEFAULT '',
  content_json LONGTEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rti_disclosures (
  section_code VARCHAR(120) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(160) NOT NULL DEFAULT 'RTI Proactive Disclosure',
  doc_url VARCHAR(512) NOT NULL DEFAULT '',
  content_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS awards (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  year VARCHAR(16) NOT NULL,
  title VARCHAR(512) NOT NULL,
  category VARCHAR(160) NOT NULL,
  paragraphs_json LONGTEXT NOT NULL,
  official_url VARCHAR(512) NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS award_photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  award_id VARCHAR(64) NOT NULL,
  image_url VARCHAR(512) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_award_photo (award_id, image_url),
  INDEX idx_award_id (award_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS success_stories (
  id VARCHAR(64) PRIMARY KEY,
  learner_name VARCHAR(255) NOT NULL,
  enrolment_no VARCHAR(120) NULL,
  course VARCHAR(160) NOT NULL DEFAULT '',
  achievement VARCHAR(255) NOT NULL DEFAULT '',
  category ENUM('Academic', 'Vocational', 'Arts & Sports', 'Inspiration') NOT NULL DEFAULT 'Academic',
  story_text LONGTEXT NOT NULL,
  photo_url VARCHAR(512) NULL,
  report_pdf_url VARCHAR(512) NULL,
  report_label VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS publications_documents (
  id VARCHAR(80) PRIMARY KEY,
  section VARCHAR(120) NOT NULL,
  title TEXT NOT NULL,
  author_or_source VARCHAR(255) NOT NULL DEFAULT '',
  file_size VARCHAR(64) NOT NULL DEFAULT '',
  year VARCHAR(16) NOT NULL DEFAULT '',
  language VARCHAR(80) NOT NULL DEFAULT '',
  pdf_url VARCHAR(512) NOT NULL,
  INDEX idx_pub_section (section)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cms_pages (
  id VARCHAR(120) PRIMARY KEY,
  section VARCHAR(64) NOT NULL,
  slug VARCHAR(120) NOT NULL,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT NOT NULL,
  content_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cms_section_slug (section, slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Regional Centres, Study Centres & Learner Queries
CREATE TABLE IF NOT EXISTS regional_centres (
  code VARCHAR(32) PRIMARY KEY,
  city VARCHAR(120) NOT NULL,
  state VARCHAR(160) NOT NULL,
  zone VARCHAR(64) NOT NULL,
  director_name VARCHAR(255) NOT NULL DEFAULT '',
  designation VARCHAR(255) NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  phone VARCHAR(160) NOT NULL DEFAULT '',
  fax VARCHAR(80) NOT NULL DEFAULT '',
  email VARCHAR(255) NOT NULL DEFAULT '',
  portal_url VARCHAR(512) NOT NULL DEFAULT '',
  jurisdiction TEXT NOT NULL,
  INDEX idx_rc_zone (zone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS study_centres (
  ai_code VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  state VARCHAR(120) NOT NULL,
  district VARCHAR(120) NOT NULL DEFAULT '',
  rc_code VARCHAR(32) NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  courses VARCHAR(255) NOT NULL DEFAULT 'Secondary, Sr. Secondary',
  INDEX idx_sc_rc (rc_code),
  INDEX idx_sc_state (state)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS learner_queries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(40) NOT NULL DEFAULT '',
  enrolment_no VARCHAR(80) NOT NULL DEFAULT '',
  subject VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL DEFAULT 'General',
  message TEXT NOT NULL,
  status ENUM('Pending', 'Replied', 'Closed') NOT NULL DEFAULT 'Pending',
  admin_reply TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_lq_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Media Galleries
CREATE TABLE IF NOT EXISTS gallery_albums (
  id VARCHAR(80) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(120) NOT NULL DEFAULT 'Events',
  cover_image VARCHAR(512) NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS gallery_photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  album_id VARCHAR(80) NOT NULL,
  title VARCHAR(255) NOT NULL DEFAULT '',
  category VARCHAR(120) NOT NULL DEFAULT '',
  caption TEXT NOT NULL,
  image_url VARCHAR(512) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_gal_photo (album_id, image_url),
  INDEX idx_gp_album (album_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS media_videos (
  id VARCHAR(80) PRIMARY KEY,
  title VARCHAR(512) NOT NULL,
  category VARCHAR(120) NOT NULL DEFAULT 'General',
  duration VARCHAR(64) NOT NULL DEFAULT '',
  url VARCHAR(512) NOT NULL,
  thumbnail_url VARCHAR(512) NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS media_audios (
  id VARCHAR(80) PRIMARY KEY,
  title VARCHAR(512) NOT NULL,
  category VARCHAR(120) NOT NULL DEFAULT 'Mukta Vidya Vani',
  url VARCHAR(512) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Auth & Audit
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('super_admin', 'editor') NOT NULL DEFAULT 'editor',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  action VARCHAR(80) NOT NULL,
  table_name VARCHAR(80) NOT NULL,
  record_id VARCHAR(120) NOT NULL DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leadership_dignitaries (
    id VARCHAR(64) PRIMARY KEY,
    role VARCHAR(200) NOT NULL,
    name VARCHAR(200) NOT NULL,
    image_url VARCHAR(512) NOT NULL,
    href VARCHAR(512) NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
