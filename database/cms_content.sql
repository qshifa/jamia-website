-- CMS Content Management Table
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

-- Insert default header content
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

-- Insert default footer content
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

-- Insert default homepage content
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

-- Insert default about page content
INSERT INTO cms_content (section, content_key, content_value, content_type) VALUES
('about', 'title', 'About Jamia Dinia Moulvibazar', 'text'),
('about', 'established', '1990', 'text'),
('about', 'leader', 'Khalifa -E- Hazrat Ahmad Shafi ؒ Shaikhul Hadith Maulana Syed Masood Ahmad ؒ', 'text'),
('about', 'area', '2 acres approx, 4 tin shed semi-paved houses, kitchen, library and Mosque', 'textarea'),
('about', 'mission', 'Jamia Dinia Moulvibazar Qaumi Madrasah is dedicated to providing quality education and holistic development opportunities to the underprivileged youth of our society.', 'textarea'),
('about', 'vision', 'Our vision is to create a nurturing educational environment where students from all walks of life can thrive academically, spiritually, and socially.', 'textarea')
ON DUPLICATE KEY UPDATE content_value = VALUES(content_value);

-- Insert default contact page content
INSERT INTO cms_content (section, content_key, content_value, content_type) VALUES
('contact', 'title', 'Contact Us', 'text'),
('contact', 'subtitle', 'Get in touch with us', 'text'),
('contact', 'address', 'Islambagh Mostafapur, Sreemangal Road, Moulvibazar, Sylhet, Bangladesh', 'textarea'),
('contact', 'email', '[email protected]', 'text'),
('contact', 'phone', '+880 1234-567890', 'text'),
('contact', 'whatsapp', 'https://wa.link/h3fxkx', 'text'),
('contact', 'map_embed', '', 'textarea')
ON DUPLICATE KEY UPDATE content_value = VALUES(content_value);
