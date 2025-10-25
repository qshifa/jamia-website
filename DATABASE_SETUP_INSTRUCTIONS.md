# 🚀 Database Setup Instructions

**Status**: ✅ Environment file created  
**Next**: Setup MySQL database  
**Time**: 5-10 minutes

---

## ✅ **Step 1: Environment File** (COMPLETED!)

The `.env` file has been created with the following settings:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=jamiadinia_db
JWT_SECRET=jamia-dinia-secure-secret-key-change-in-production-xyz789
```

**No action needed - already done!** ✅

---

## 🚀 **Step 2: Setup Database** (Choose One Method)

### **Method A: Automated Setup (EASIEST)** ⭐ Recommended

Just run one of these scripts:

#### **Option 1: Using Batch File**
```bash
# Double-click this file OR run in Command Prompt:
setup-database.bat
```

#### **Option 2: Using PowerShell**
```powershell
# Right-click PowerShell → Run as Administrator
cd h:\jamia-dinia
.\setup-database.ps1
```

**That's it!** The script will:
- ✅ Check if MySQL is running
- ✅ Create database `jamiadinia_db`
- ✅ Import all 10 tables
- ✅ Create admin user

---

### **Method B: Manual Setup Using XAMPP** (Visual)

#### **1. Start MySQL**
```
1. Open XAMPP Control Panel
2. Click "Start" button next to MySQL
3. Wait for green "Running" status
4. Click "Admin" button → Opens phpMyAdmin
```

#### **2. Create Database**
```
1. In phpMyAdmin, click "New" in left sidebar
2. Database name: jamiadinia_db
3. Collation: utf8mb4_general_ci
4. Click "Create" button
```

#### **3. Import Schema**
```
1. Click on "jamiadinia_db" in left sidebar
2. Click "Import" tab at top
3. Click "Choose File" button
4. Select: database-schema.sql
5. Scroll down, click "Go"
6. Wait for green success message
```

#### **4. Create Admin User**
```
1. Click "SQL" tab at top
2. Click "Choose File" button
3. Select: create-admin-user.sql
4. Click "Go"
5. Should see: "1 row inserted"
```

#### **5. Verify**
```
1. Click on "admin_users" table in left sidebar
2. Should see 1 admin user:
   - Name: Super Admin
   - Email: admin@jamiadinia.com
   - Role: super_admin
   - Status: active
```

---

### **Method C: Command Line** (For Experts)

```bash
# 1. Start MySQL (if not running)
net start MySQL

# 2. Create database
mysql -u root -e "CREATE DATABASE jamiadinia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"

# 3. Import schema
mysql -u root jamiadinia_db < database-schema.sql

# 4. Create admin user
mysql -u root < create-admin-user.sql

# 5. Verify
mysql -u root jamiadinia_db -e "SELECT * FROM admin_users;"
```

---

## 🎯 **Step 3: Start the Website**

After database setup is complete:

```bash
# Make sure you're in the project folder
cd h:\jamia-dinia

# Start development server
npm run dev
```

**Expected output:**
```
✓ Ready in 2.5s
○ Local:   http://localhost:3000
✓ Compiled / in 1.2s
```

**No more ECONNREFUSED errors!** ✅

---

## ✅ **Step 4: Test Everything**

### **Test Public Website**
```
1. Open: http://localhost:3000
2. Should see beautiful homepage ✅
3. Check browser console (F12) - no errors ✅
4. Navigate to different pages - all work ✅
```

### **Test Admin Login**
```
1. Open: http://localhost:3000/admin
2. Email: admin@jamiadinia.com
3. Password: admin123
4. Click "Sign In to Dashboard"
5. Should redirect to dashboard ✅
```

### **Test Admin Features**
```
✅ Dashboard loads with 6 stat cards
✅ Sidebar shows 8 menu items
✅ Can navigate to all pages
✅ No database errors in console
```

---

## 🔍 **Troubleshooting**

### **Problem: MySQL won't start**

**Check Port Conflict:**
```bash
# Check if port 3306 is in use
netstat -ano | findstr :3306

# If something is using it, stop that service or change MySQL port
```

**Check Services:**
```bash
# Stop any conflicting MySQL service
net stop MySQL

# Then start XAMPP MySQL
```

---

### **Problem: Script says "MySQL not running"**

**Solution:**
```
1. Open XAMPP Control Panel
2. Make sure MySQL shows "Running" in green
3. If not, click "Start" button
4. Wait 5 seconds
5. Try script again
```

---

### **Problem: "Access denied for user 'root'"**

**Solution - Set MySQL Password:**

**Option A: In .env file**
```env
# If your MySQL root has a password:
DB_PASSWORD=your_mysql_password
```

**Option B: Update scripts**
```bash
# Add -p flag to mysql commands:
mysql -u root -p < create-admin-user.sql
# Then enter your password when prompted
```

---

### **Problem: Import fails in phpMyAdmin**

**Solutions:**

**1. File too large:**
```
In phpMyAdmin:
- Click "Import" tab
- Look for "Max: XX MB"
- If database-schema.sql is larger, increase PHP upload_max_filesize
```

**2. Try command line instead:**
```bash
mysql -u root jamiadinia_db < database-schema.sql
```

---

### **Problem: Admin login still doesn't work**

**Verify Checklist:**

```sql
-- 1. Check database exists
SHOW DATABASES LIKE 'jamiadinia_db';

-- 2. Check tables exist (should show 10)
USE jamiadinia_db;
SHOW TABLES;

-- 3. Check admin user exists
SELECT * FROM admin_users;

-- 4. Check .env file
-- Make sure DB_PASSWORD matches your MySQL password
```

---

## 📋 **Quick Reference**

### **Files Created**
- ✅ `.env` - Environment configuration
- ✅ `setup-database.bat` - Windows batch script
- ✅ `setup-database.ps1` - PowerShell script
- ✅ `create-admin-user.sql` - Admin user creation
- ✅ `database-schema.sql` - Database structure (already existed)

### **Database Info**
- **Name**: jamiadinia_db
- **Tables**: 10
- **Charset**: utf8mb4
- **Collation**: utf8mb4_general_ci

### **Admin Credentials**
- **Email**: admin@jamiadinia.com
- **Password**: admin123
- **Role**: super_admin

### **Important URLs**
- **Website**: http://localhost:3000
- **Admin**: http://localhost:3000/admin
- **phpMyAdmin**: http://localhost/phpmyadmin

---

## 🎉 **Success Indicators**

You'll know setup was successful when:

✅ MySQL service is running (green in XAMPP)  
✅ Database `jamiadinia_db` exists  
✅ 10 tables are visible in phpMyAdmin  
✅ `admin_users` table has 1 row  
✅ `npm run dev` runs without errors  
✅ No ECONNREFUSED in console  
✅ Website loads at localhost:3000  
✅ Can login to admin panel  
✅ Dashboard shows without errors  

---

## 🚀 **Next Steps After Setup**

1. **Change Default Password**
   ```
   1. Login to admin panel
   2. Go to Settings
   3. Update admin password
   ```

2. **Add Content**
   ```
   - Upload images to gallery
   - Create news posts
   - Add notices
   - Configure site settings
   ```

3. **Test Features**
   ```
   - Try all CRUD operations
   - Test search functionality
   - Check filters work
   - Verify forms submit
   ```

4. **Prepare for Production**
   ```
   - Update .env for production
   - Change JWT_SECRET
   - Configure SMTP
   - Follow CPANEL_DEPLOYMENT.md
   ```

---

## 💡 **Pro Tips**

### **Tip 1: Keep MySQL Running**
```
During development, keep XAMPP MySQL running
Avoid starting/stopping repeatedly
```

### **Tip 2: Backup Regularly**
```sql
-- Export database in phpMyAdmin
-- Export → Quick → Go
-- Save the .sql file
```

### **Tip 3: Check Logs**
```bash
# In terminal running npm run dev
# Red errors = need attention
# Yellow warnings = optional fixes
```

### **Tip 4: Browser Console**
```
Press F12 in browser
Check Console tab
Red errors = something broke
```

---

## ✅ **Checklist**

Before considering setup complete:

- [ ] .env file exists with correct settings
- [ ] MySQL is running in XAMPP
- [ ] Database jamiadinia_db created
- [ ] All 10 tables imported
- [ ] Admin user created and verified
- [ ] `npm run dev` runs without errors
- [ ] Website loads at localhost:3000
- [ ] Can login to admin panel
- [ ] Dashboard displays correctly
- [ ] No errors in browser console

---

## 🆘 **Still Having Issues?**

If setup still doesn't work after trying all methods:

1. **Check MySQL is actually running**
   - XAMPP panel shows green "Running"
   - Or: `netstat -ano | findstr :3306` shows process

2. **Verify .env file**
   - File exists in project root
   - DB_PASSWORD matches your MySQL password
   - No typos in settings

3. **Check database**
   - Open phpMyAdmin
   - jamiadinia_db should be visible
   - Click on it, should show 10 tables

4. **Restart everything**
   - Stop npm dev server (Ctrl+C)
   - Close browser
   - Restart MySQL in XAMPP
   - Start npm dev server again
   - Clear browser cache (Ctrl+Shift+Delete)

---

## 📞 **Support Files**

For more help, check these files:
- `QUICK_DATABASE_SETUP.md` - Detailed step-by-step
- `COMPREHENSIVE_PROJECT_REVIEW.md` - Full project analysis
- `README.md` - Project overview
- `QUICK_START.md` - Getting started guide

---

**Ready to start? Run the automated setup script or follow the manual steps above!** 🚀

**Estimated Time**: 5-10 minutes  
**Difficulty**: Easy  
**Result**: Fully functional website ✅
