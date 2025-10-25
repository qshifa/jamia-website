# 🚀 Quick Database Setup Guide

**Time Required**: 10-15 minutes  
**Difficulty**: Easy  
**Prerequisites**: XAMPP or MySQL installed

---

## 🎯 **Your Project is 95% Complete!**

The website is **fully built** and **ready to run**. You just need to set up the database!

**What's blocking**: Missing `.env` file and database not configured

---

## ⚡ **Quick Setup (3 Steps)**

### **Step 1: Create .env File** (2 minutes)

#### **Option A: Copy & Edit**
```bash
# In your project folder
cp .env.example .env
```

Then edit `.env` file with these settings:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=jamiadinia_db
DB_PORT=3306

# JWT Secret (IMPORTANT: Change this!)
JWT_SECRET=jamia-dinia-super-secret-key-2024-xyz

# Admin Login (Default credentials)
ADMIN_EMAIL=admin@jamiadinia.com
ADMIN_PASSWORD=admin123

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

#### **Option B: Create Manually**
1. Create new file named `.env` in project root
2. Copy the content above
3. Save the file

---

### **Step 2: Setup MySQL Database** (5 minutes)

#### **Using XAMPP (Recommended for Windows)**

**A. Start MySQL:**
```
1. Open XAMPP Control Panel
2. Click "Start" button next to MySQL
3. Wait for green status
4. Click "Admin" button to open phpMyAdmin
```

**B. Create Database:**
```
1. In phpMyAdmin, click "New" in left sidebar
2. Database name: jamiadinia_db
3. Collation: utf8mb4_general_ci
4. Click "Create"
```

**C. Import Schema:**
```
1. Select "jamiadinia_db" from left sidebar
2. Click "Import" tab at top
3. Click "Choose File"
4. Select: database-schema.sql (from your project folder)
5. Click "Go" at bottom
6. Wait for success message
```

**D. Verify Tables:**
```
1. Click on "jamiadinia_db" in left sidebar
2. You should see 10 tables:
   - admin_users
   - admissions
   - contact_messages
   - donations
   - exam_results
   - gallery_items
   - news_posts
   - notices
   - site_settings
   - activity_logs
```

**E. Create Admin User:**
```sql
1. Click on "SQL" tab
2. Paste this query:

INSERT INTO admin_users (name, email, password, role, status) 
VALUES (
  'Super Admin', 
  'admin@jamiadinia.com',
  '$2a$10$rKxdYQvXGHE9UPZ5dKbUguV9.Wt5fN8TkjXZ.Jw7WGJLbQXlQ5V8K',
  'super_admin',
  'active'
);

3. Click "Go"
4. Success! Admin user created
   Email: admin@jamiadinia.com
   Password: admin123
```

---

#### **Using MySQL Command Line (Alternative)**

```bash
# 1. Start MySQL
net start MySQL

# 2. Login to MySQL
mysql -u root -p
# (Press Enter if no password)

# 3. Create database
CREATE DATABASE jamiadinia_db;
USE jamiadinia_db;

# 4. Exit MySQL
exit;

# 5. Import schema
mysql -u root -p jamiadinia_db < database-schema.sql

# 6. Create admin user
mysql -u root -p jamiadinia_db
INSERT INTO admin_users (name, email, password, role, status) 
VALUES ('Super Admin', 'admin@jamiadinia.com', 
'$2a$10$rKxdYQvXGHE9UPZ5dKbUguV9.Wt5fN8TkjXZ.Jw7WGJLbQXlQ5V8K',
'super_admin', 'active');
exit;
```

---

### **Step 3: Start the Website** (1 minute)

```bash
# Make sure you're in project folder
cd h:\jamia-dinia

# Start development server
npm run dev
```

**You should see:**
```
✓ Ready in 2.5s
○ Local:        http://localhost:3000
✓ Compiled / in 1.2s
```

---

## ✅ **Verification Steps**

### **Test Public Website**
1. Open browser: `http://localhost:3000`
2. You should see the beautiful homepage ✅
3. No database errors in console ✅
4. Navigation works ✅

### **Test Admin Panel**
1. Open: `http://localhost:3000/admin`
2. Login with:
   - Email: `admin@jamiadinia.com`
   - Password: `admin123`
3. Should redirect to dashboard ✅
4. Sidebar shows 8 menu items ✅
5. No errors ✅

### **Test Admin Features**
- ✅ Dashboard shows statistics
- ✅ Can view admissions
- ✅ Can create news post
- ✅ Can add notice
- ✅ Can manage gallery
- ✅ Can view messages
- ✅ Can add results
- ✅ Can change settings

---

## 🔍 **Troubleshooting**

### **Problem: Can't create .env file**

**Solution**:
```bash
# Use PowerShell or Command Prompt
cd h:\jamia-dinia
notepad .env

# Paste the content, then save
```

---

### **Problem: MySQL won't start in XAMPP**

**Causes & Solutions**:

**1. Port 3306 already in use**
```bash
# Check what's using port 3306
netstat -ano | findstr :3306

# Stop the conflicting service or change MySQL port in XAMPP config
```

**2. Apache is using port 80**
```bash
# Just start MySQL, you don't need Apache
# Only click "Start" for MySQL module
```

**3. MySQL service already running**
```bash
# Stop existing MySQL service
net stop MySQL

# Then start XAMPP MySQL
```

---

### **Problem: Database import fails**

**Solution**:
```
1. Make sure you selected jamiadinia_db database first
2. File must be database-schema.sql from project root
3. Check file size is ~8KB
4. Try increasing max upload size in phpMyAdmin
```

---

### **Problem: Admin login fails**

**Check these**:

**1. Database connected?**
```bash
# Look in terminal/console
# Should NOT see: ECONNREFUSED
```

**2. Admin user exists?**
```sql
# In phpMyAdmin SQL tab:
SELECT * FROM admin_users;

# Should show 1 row
```

**3. Correct credentials?**
```
Email: admin@jamiadinia.com
Password: admin123
```

**4. JWT_SECRET set?**
```env
# In .env file, must have:
JWT_SECRET=some-random-string-here
```

---

### **Problem: Pages show 500 error**

**Common causes**:

**1. .env file not created**
```bash
# Check if file exists
dir .env

# If not found, create it!
```

**2. MySQL not running**
```bash
# Check XAMPP Control Panel
# MySQL should have green "Running" status
```

**3. Database not imported**
```bash
# In phpMyAdmin, check jamiadinia_db
# Should have 10 tables
```

---

## 📋 **Quick Reference**

### **Default Credentials**

| Service | Username | Password |
|---------|----------|----------|
| **Admin Panel** | admin@jamiadinia.com | admin123 |
| **MySQL (XAMPP)** | root | (empty) |
| **phpMyAdmin** | root | (empty) |

### **Important URLs**

| Service | URL |
|---------|-----|
| **Website** | http://localhost:3000 |
| **Admin Login** | http://localhost:3000/admin |
| **Admin Dashboard** | http://localhost:3000/admin/dashboard |
| **phpMyAdmin** | http://localhost/phpmyadmin |

### **Important Files**

| File | Purpose |
|------|---------|
| `.env` | Configuration (create this!) |
| `.env.example` | Template for .env |
| `database-schema.sql` | Database structure |
| `package.json` | Dependencies |

---

## ⚡ **Super Quick Setup (Copy-Paste)**

If you know what you're doing, here's the fastest way:

### **Windows PowerShell**
```powershell
# 1. Create .env
cd h:\jamia-dinia
@"
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=jamiadinia_db
DB_PORT=3306
JWT_SECRET=jamia-dinia-secret-2024
ADMIN_EMAIL=admin@jamiadinia.com
ADMIN_PASSWORD=admin123
NEXT_PUBLIC_SITE_URL=http://localhost:3000
"@ | Out-File -FilePath .env -Encoding utf8

# 2. Start dev server
npm run dev
```

### **Then in phpMyAdmin**:
1. Create database: `jamiadinia_db`
2. Import: `database-schema.sql`
3. Run SQL:
```sql
INSERT INTO admin_users (name, email, password, role, status) 
VALUES ('Super Admin', 'admin@jamiadinia.com',
'$2a$10$rKxdYQvXGHE9UPZ5dKbUguV9.Wt5fN8TkjXZ.Jw7WGJLbQXlQ5V8K',
'super_admin', 'active');
```

**Done! Visit http://localhost:3000**

---

## 🎉 **Success Checklist**

After completing setup, you should have:

- [x] .env file created with correct settings
- [x] MySQL running (green in XAMPP)
- [x] Database jamiadinia_db exists
- [x] 10 tables imported successfully
- [x] Admin user created
- [x] npm run dev running without errors
- [x] Website loads at http://localhost:3000
- [x] Can login to admin panel
- [x] Dashboard shows without errors

---

## 🆘 **Still Having Issues?**

### **Check These in Order:**

1. **Is MySQL running?**
   - XAMPP Control Panel → MySQL should be green

2. **Does .env file exist?**
   - `dir .env` should show the file

3. **Is database created?**
   - phpMyAdmin should show jamiadinia_db

4. **Are tables imported?**
   - jamiadinia_db should have 10 tables

5. **Is admin user created?**
   - Check admin_users table has 1 row

6. **Is dev server running?**
   - Terminal should show "Ready in X.Xs"

---

## 💡 **Pro Tips**

### **Tip 1: Keep XAMPP Running**
```
For development, keep XAMPP MySQL running
No need to start/stop repeatedly
```

### **Tip 2: Backup Before Changes**
```sql
-- Export database regularly
-- phpMyAdmin → Export → Go
```

### **Tip 3: Check Console for Errors**
```bash
# In browser, press F12
# Check Console tab for errors
# Red errors = something wrong
```

### **Tip 4: Restart Server After .env Changes**
```bash
# Stop server: Ctrl+C
# Restart: npm run dev
```

---

## 🎯 **Next Steps After Setup**

Once everything works:

1. **Test All Features**
   - Create a news post
   - Add a notice
   - Upload to gallery
   - Add exam results

2. **Add Real Content**
   - Upload actual images
   - Write news articles
   - Configure settings

3. **Customize**
   - Change colors if needed
   - Update content
   - Add your logo

4. **Prepare for Production**
   - Follow CPANEL_DEPLOYMENT.md
   - Change admin password
   - Update JWT_SECRET

---

## ✅ **That's It!**

**Time Investment**: 10-15 minutes  
**Difficulty**: Easy  
**Result**: Fully functional website  

**Your beautiful Jamia Dinia website is ready to use!** 🎉

---

**Need Help?**
- Check COMPREHENSIVE_PROJECT_REVIEW.md for detailed analysis
- See QUICK_START.md for more info
- Review error messages in terminal
