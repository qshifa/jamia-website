-- ============================================
-- CMS Database Setup Script
-- Run this in phpMyAdmin or MySQL command line
-- ============================================

USE jamia_db;

-- Drop existing table (CAREFUL - removes all CMS data!)
-- Uncomment next line only if you want to start fresh
-- DROP TABLE IF EXISTS cms_content;

-- Create CMS content table
CREATE TABLE IF NOT EXISTS cms_content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  section VARCHAR(50) NOT NULL,
  content_key VARCHAR(100) NOT NULL,
  content_value TEXT,
  content_type ENUM('text', 'textarea', 'html', 'image', 'json') DEFAULT 'text',
  order_index INT DEFAULT 0,
  updated_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_section_key (section, content_key),
  INDEX idx_section (section),
  INDEX idx_updated_at (updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default HEADER content
INSERT INTO cms_content (section, content_key, content_value, content_type) VALUES
('header', 'site_name', 'JAMIA DINIA MOULVIBAZAR', 'text'),
('header', 'tagline', 'We Give Education Free To Poor Students', 'text'),
('header', 'logo_url', '', 'image'),
('header', 'email', '[email protected]', 'text'),
('header', 'phone', '+880 1234-567890', 'text'),
('header', 'whatsapp_url', 'https://wa.link/h3fxkx', 'text'),
('header', 'show_top_bar', 'true', 'text'),
('header', 'show_donate_button', 'true', 'text'),
('header', 'donate_url', '/donate', 'text')
ON DUPLICATE KEY UPDATE content_value = VALUES(content_value);

-- Insert default FOOTER content
INSERT INTO cms_content (section, content_key, content_value, content_type) VALUES
('footer', 'about_text', 'Jamia Dinia Moulvibazar is a renowned Islamic educational institution dedicated to providing quality education and holistic development opportunities.', 'textarea'),
('footer', 'address', 'Islambagh Mostafapur, Sreemangal Road, Moulvibazar, Sylhet, Bangladesh', 'textarea'),
('footer', 'email', '[email protected]', 'text'),
('footer', 'phone', '+880 1234-567890', 'text'),
('footer', 'facebook_url', 'https://facebook.com/jamiadinia', 'text'),
('footer', 'youtube_url', 'https://youtube.com/@jamiadinia', 'text'),
('footer', 'whatsapp_url', 'https://wa.link/h3fxkx', 'text'),
('footer', 'copyright_text', '© 2024 Jamia Dinia Moulvibazar. All rights reserved.', 'text'),
('footer', 'developer_name', 'চৌধুরী মাশকুর সালাম', 'text'),
('footer', 'developer_company', 'Profession IT Agency', 'text'),
('footer', 'developer_website', 'www.professionit.com', 'text')
ON DUPLICATE KEY UPDATE content_value = VALUES(content_value);

-- Insert default HOMEPAGE content
INSERT INTO cms_content (section, content_key, content_value, content_type, order_index) VALUES
('homepage', 'hero_title', 'JAMIA DINIA MOULVIBAZAR', 'text', 1),
('homepage', 'hero_subtitle', 'We Give Education Free To Poor Students', 'text', 2),
('homepage', 'hero_description', 'Empowering students with Islamic knowledge, ethical values, and modern education since 1990.', 'textarea', 3),
('homepage', 'quran_verse', 'The likeness of those who spend in the way of Allah is like a grain of grain; From which seven grains grow, each containing a hundred grains. And Allah multiplies for whomever He wills. Allah is All-Merciful, All-Knowing.', 'textarea', 4),
('homepage', 'quran_reference', 'Surah Baqarah: Verse 261', 'text', 5),
('homepage', 'students_count', '1000+', 'text', 6),
('homepage', 'teachers_count', '50+', 'text', 7),
('homepage', 'years_count', '34+', 'text', 8)
ON DUPLICATE KEY UPDATE content_value = VALUES(content_value);

-- Verify installation
SELECT 'CMS Content Table Created Successfully!' as Status;

SELECT section, COUNT(*) as item_count 
FROM cms_content 
GROUP BY section 
ORDER BY section;

SELECT * FROM cms_content WHERE section = 'header';
