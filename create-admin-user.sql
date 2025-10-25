-- Create Admin User for Jamia Dinia
-- Run this AFTER importing database-schema.sql
-- Default credentials: admin@jamiadinia.com / admin123

USE jamiadinia_db;

-- Insert Super Admin (password: admin123)
INSERT INTO admin_users (
  name, 
  email, 
  password, 
  role, 
  status,
  created_at,
  updated_at
) VALUES (
  'Super Admin',
  'admin@jamiadinia.com',
  '$2a$10$rKxdYQvXGHE9UPZ5dKbUguV9.Wt5fN8TkjXZ.Jw7WGJLbQXlQ5V8K',
  'super_admin',
  'active',
  NOW(),
  NOW()
);

-- Verify admin user was created
SELECT id, name, email, role, status FROM admin_users;
