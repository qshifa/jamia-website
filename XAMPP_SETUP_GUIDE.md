# 🚀 XAMPP Setup Guide - Quick Local Testing

**Complete setup guide for testing Jamia Dinia website on XAMPP**

---

## ✅ Prerequisites Check

Before starting, ensure you have:
- [x] XAMPP installed (Apache + MySQL + PHP)
- [x] Node.js 18+ installed
- [x] npm installed
- [x] Project files in `c:\xampp\htdocs\jamia`

---

## 📋 Step-by-Step Setup

### **Step 1: Start XAMPP Services** (2 minutes)

1. **Open XAMPP Control Panel**
   ```
   Start → XAMPP Control Panel
   ```

2. **Start MySQL Service**
   - Click "Start" button next to "MySQL"
   - Wait for it to turn green
   - Port should show: 3306

3. **Verify MySQL is Running**
   - Click "Admin" button next to MySQL
   - phpMyAdmin should open in browser
   - URL: http://localhost/phpmyadmin

---

### **Step 2: Create Database** (5 minutes)

#### **Option A: Using phpMyAdmin (Recommended)**

1. **Open phpMyAdmin**
   - Visit: http://localhost/phpmyadmin
   - Username: `root`
   - Password: (leave empty for default XAMPP)

2. **Create Database**
   - Click "New" in left sidebar
   - Database name: `jamiadinia_db`
   - Collation: `utf8mb4_unicode_ci`
   - Click "Create"

3. **Import Schema**
   - Click on `jamiadinia_db` in left sidebar
   - Go to "Import" tab
   - Click "Choose File"
   - Select: `c:\xampp\htdocs\jamia\database-schema.sql`
   - Click "Go" at bottom
   - Wait for success message

4. **Verify Tables**
   - You should see 10 tables:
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

#### **Option B: Using MySQL Command Line**

```bash
# Open Command Prompt
cd C:\xampp\mysql\bin

# Login to MySQL (password is empty by default)
mysql -u root -p
# Press Enter when asked for password

# Create database
CREATE DATABASE jamiadinia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE jamiadinia_db;

# Exit MySQL
EXIT;

# Import schema
mysql -u root jamiadinia_db < C:\xampp\htdocs\jamia\database-schema.sql

# Verify
mysql -u root jamiadinia_db -e "SHOW TABLES;"
```

---

### **Step 3: Create Admin User** (3 minutes)

You need to create an admin user to login to the admin panel.

#### **Generate Password Hash**

1. **Open Command Prompt in project folder**
   ```bash
   cd C:\xampp\htdocs\jamia
   ```

2. **Generate password hash**
   ```bash
   node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('admin123', 10));"
   ```
   
3. **Copy the hash output** (will look like: `$2a$10$...`)

#### **Insert Admin User**

1. **Go to phpMyAdmin**
   - Visit: http://localhost/phpmyadmin
   - Select `jamiadinia_db` database
   - Click on `admin_users` table
   - Click "Insert" tab

2. **Fill in the form**:
   - `id`: (leave auto-increment)
   - `name`: Super Admin
   - `email`: admin@jamiadinia.com
   - `password`: (paste the hash from step 2)
   - `role`: super_admin
   - `avatar`: (leave NULL)
   - `created_at`: (leave default)
   - `updated_at`: (leave default)
   - `last_login`: (leave NULL)
   - `status`: active

3. **Click "Go"** to insert

#### **Quick SQL Method**

Alternatively, go to SQL tab and run:

```sql
USE jamiadinia_db;

-- Insert admin user (password: admin123)
INSERT INTO admin_users (name, email, password, role, status) VALUES 
('Super Admin', 'admin@jamiadinia.com', '$2a$10$YourHashHere', 'super_admin', 'active');

-- Verify
SELECT id, name, email, role FROM admin_users;
```

---

### **Step 4: Verify Environment File** (1 minute)

The `.env` file should already be configured correctly. Let's verify:

1. **Check .env file exists**
   ```bash
   dir C:\xampp\htdocs\jamia\.env
   ```

2. **Verify contents match XAMPP settings**
   - Open: `c:\xampp\htdocs\jamia\.env`
   - Should contain:

```env
# Database Configuration (XAMPP defaults)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=jamiadinia_db
DB_PORT=3306

# Authentication
JWT_SECRET=jamia-dinia-secure-secret-key-change-in-production-xyz789
ADMIN_EMAIL=admin@jamiadinia.com
ADMIN_PASSWORD=admin123

# Site URL (Local)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Other settings...
```

✅ **Your .env is already configured correctly for XAMPP!**

---

### **Step 5: Install Dependencies** (2 minutes)

1. **Open Command Prompt**
   ```bash
   cd C:\xampp\htdocs\jamia
   ```

2. **Check if node_modules exists**
   ```bash
   dir node_modules
   ```

3. **If node_modules exists, skip installation**
   - Dependencies are already installed ✅

4. **If not, install dependencies**
   ```bash
   npm install
   ```

---

### **Step 6: Start Development Server** (1 minute)

1. **Run development server**
   ```bash
   cd C:\xampp\htdocs\jamia
   npm run dev
   ```

2. **Wait for success message**
   ```
   ▲ Next.js 14.2.33
   - Local:        http://localhost:3000
   - Environments: .env
   
   ✓ Ready in 2.5s
   ```

3. **Keep this terminal open**
   - Don't close it while testing
   - You'll see logs here

---

## 🧪 Testing Checklist

### **Test 1: Homepage** ✅

1. **Open browser**
   - Visit: http://localhost:3000
   
2. **Verify**
   - [ ] Page loads without errors
   - [ ] Hero section displays
   - [ ] Statistics cards show
   - [ ] Departments section visible
   - [ ] No console errors (F12 → Console)

### **Test 2: Public Pages** ✅

Test each page:
- [ ] About: http://localhost:3000/about
- [ ] Mission & Vision: http://localhost:3000/mission-vision
- [ ] Classes: http://localhost:3000/classes
- [ ] News: http://localhost:3000/news
- [ ] Gallery: http://localhost:3000/gallery
- [ ] Contact: http://localhost:3000/contact
- [ ] Donate: http://localhost:3000/donate
- [ ] Admission: http://localhost:3000/admission
- [ ] Notices: http://localhost:3000/notices
- [ ] Results: http://localhost:3000/results

### **Test 3: Contact Form** ✅

1. **Go to Contact page**
   - Visit: http://localhost:3000/contact

2. **Fill out form**
   - Name: Test User
   - Email: test@example.com
   - Phone: +880 123-456-7890
   - Subject: Test Message
   - Message: This is a test message

3. **Submit form**
   - Click "Send Message"
   - Should see success message

4. **Verify in database**
   - phpMyAdmin → jamiadinia_db → contact_messages
   - Should see new entry

### **Test 4: Admin Login** ✅

1. **Go to Admin page**
   - Visit: http://localhost:3000/admin

2. **Login**
   - Email: admin@jamiadinia.com
   - Password: admin123
   - Click "Sign In"

3. **Verify**
   - [ ] Redirects to dashboard
   - [ ] Dashboard loads
   - [ ] Statistics display
   - [ ] Sidebar menu visible

### **Test 5: Admin Dashboard** ✅

1. **Check statistics cards**
   - [ ] Pending Admissions count
   - [ ] New Messages count
   - [ ] Published Posts count
   - [ ] Gallery Items count
   - [ ] Total Donations
   - [ ] Pinned Notices

2. **All should show 0 (fresh database)**

### **Test 6: Create News Post** ✅

1. **Go to News section**
   - Click "News Posts" in sidebar
   - Or visit: http://localhost:3000/admin/news

2. **Click "Add New Post"**

3. **Fill form**
   - Title: Test News Post
   - Slug: test-news-post
   - Excerpt: This is a test excerpt
   - Content: This is test content
   - Category: Events
   - Status: published
   - Featured Image URL: (any image URL or leave blank)

4. **Click "Save Post"**

5. **Verify**
   - [ ] Post appears in list
   - [ ] Status shows "published"
   - [ ] Can edit post
   - [ ] Can delete post

### **Test 7: Create Notice** ✅

1. **Go to Notices section**
   - Click "Notices" in sidebar

2. **Click "Add New Notice"**

3. **Fill form**
   - Title: Test Notice
   - Content: Important announcement
   - Category: General
   - Status: active
   - Pin Notice: (check if you want)

4. **Click "Save Notice"**

5. **Verify**
   - [ ] Notice appears in list
   - [ ] Can mark as pinned
   - [ ] Can edit
   - [ ] Can delete

### **Test 8: View Public Pages with Content** ✅

1. **Go to public News page**
   - Visit: http://localhost:3000/news
   - Should see your test post

2. **Go to public Notices page**
   - Visit: http://localhost:3000/notices
   - Should see your test notice

3. **Verify styling and layout**
   - [ ] Cards display correctly
   - [ ] Colors and gradients work
   - [ ] Responsive on mobile (F12 → Toggle device toolbar)

### **Test 9: Admission Form** ✅

1. **Go to Admission page**
   - Visit: http://localhost:3000/admission

2. **Fill form**
   - Student Name: Test Student
   - Father's Name: Test Father
   - Mother's Name: Test Mother
   - Date of Birth: 2010-01-01
   - Gender: Male
   - Phone: +880 123-456-7890
   - Email: student@example.com
   - Address: Test Address
   - Department: Hifz
   - Previous Education: None

3. **Submit**
   - Click "Submit Application"
   - Should see success message

4. **Verify in Admin**
   - Go to: http://localhost:3000/admin/admissions
   - Should see new application
   - Status should be "pending"

### **Test 10: Gallery Upload** ✅

1. **Go to Gallery section**
   - Visit: http://localhost:3000/admin/gallery

2. **Click "Add New Item"**

3. **Fill form**
   - Title: Test Image
   - Description: Test description
   - Image URL: https://via.placeholder.com/600x400
   - Category: Events
   - Type: image
   - Status: active

4. **Save and verify**
   - [ ] Item appears in list
   - [ ] Image displays correctly
   - [ ] Can edit and delete

---

## ✅ Success Indicators

If everything works, you should see:

1. **Database**
   - ✅ 10 tables created
   - ✅ 1 admin user
   - ✅ Test content in tables

2. **Frontend**
   - ✅ All pages load without errors
   - ✅ Responsive design works
   - ✅ Forms submit successfully
   - ✅ Animations work smoothly

3. **Admin Panel**
   - ✅ Login successful
   - ✅ Dashboard displays statistics
   - ✅ All CRUD operations work
   - ✅ Content shows on public pages

4. **No Errors**
   - ✅ No console errors in browser
   - ✅ No 500 errors from API
   - ✅ No database connection errors
   - ✅ No build errors

---

## 🐛 Common Issues & Solutions

### **Issue 1: Can't connect to database**

**Error**: `ECONNREFUSED` or `Connection refused`

**Solution**:
```bash
# 1. Check if MySQL is running in XAMPP
# 2. Verify .env settings:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=jamiadinia_db
DB_PORT=3306

# 3. Test connection in phpMyAdmin
```

### **Issue 2: Admin login fails**

**Error**: `Invalid credentials`

**Solutions**:
1. **Check if admin user exists**
   ```sql
   SELECT * FROM admin_users;
   ```

2. **Password hash issue**
   - Generate new hash: `node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('admin123', 10));"`
   - Update in database

3. **Clear browser cache**
   - Press Ctrl + Shift + Delete
   - Clear cookies and cache

### **Issue 3: Port 3000 already in use**

**Error**: `Port 3000 is already in use`

**Solutions**:
1. **Stop other Next.js apps**
2. **Or use different port**
   ```bash
   npm run dev -- -p 3001
   # Then visit: http://localhost:3001
   ```

### **Issue 4: npm run dev fails**

**Error**: Various npm errors

**Solutions**:
```bash
# 1. Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# 2. Clear npm cache
npm cache clean --force

# 3. Reinstall
npm install

# 4. Try again
npm run dev
```

### **Issue 5: Images not displaying**

**Solution**:
- Use full URLs for images (http:// or https://)
- Or upload images to public folder
- Update image paths in admin panel

---

## 🚀 Ready for cPanel Deployment

Once all tests pass in XAMPP, you're ready to deploy to cPanel!

### **What's Working**
- ✅ Database structure verified
- ✅ All API endpoints tested
- ✅ Admin panel functional
- ✅ Forms submitting correctly
- ✅ Authentication working
- ✅ Content management working

### **Next: Deploy to cPanel**

Follow the **DEPLOYMENT_CHECKLIST.md** for cPanel deployment:

1. **Export database from XAMPP**
   ```bash
   # In phpMyAdmin
   # Select jamiadinia_db → Export → Go
   # Save file: jamiadinia_db.sql
   ```

2. **Backup any uploaded content**
   - Copy files from public/uploads

3. **Follow cPanel deployment steps**
   - See: `DEPLOYMENT_CHECKLIST.md` → Option B

---

## 📝 Test Results Checklist

Mark as complete after testing:

- [ ] XAMPP MySQL started
- [ ] Database created and schema imported
- [ ] Admin user created
- [ ] Development server running
- [ ] Homepage loads correctly
- [ ] All 14 public pages work
- [ ] Contact form submits
- [ ] Admin login successful
- [ ] Dashboard displays
- [ ] Can create news posts
- [ ] Can create notices
- [ ] Can manage admissions
- [ ] Can manage gallery
- [ ] Mobile responsive verified
- [ ] No console errors
- [ ] Ready for cPanel deployment ✅

---

**Testing Started**: ___________  
**All Tests Passed**: ___________  
**Ready for Production**: ___________

---

Good luck with your deployment! 🚀
