# 🔧 CMS Troubleshooting Guide

## Issue: CMS Changes Not Appearing on Homepage

---

## 🎯 Quick Diagnostics

### **Step 1: Check if Database Table Exists**

Run this SQL in phpMyAdmin or MySQL:

```sql
-- Check if table exists
SHOW TABLES LIKE 'cms_content';

-- If exists, check data
SELECT * FROM cms_content WHERE section = 'header';

-- Check count
SELECT section, COUNT(*) as count FROM cms_content GROUP BY section;
```

**Expected Result**:
- Table `cms_content` should exist
- Should have ~9 rows for `header` section
- Should have data in `content_value` column

---

### **Step 2: Create/Populate Database**

If table doesn't exist or is empty, run the SQL file:

```sql
-- Run this file in phpMyAdmin
-- File: database/cms_content.sql

-- Or manually create table:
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
  UNIQUE KEY unique_section_key (section, content_key)
);

-- Insert default header data:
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
```

---

### **Step 3: Test API Endpoint**

**Option A: Browser Test**
1. Open: `http://localhost:3000/test-cms-api.html`
2. Click "Test GET /api/cms?section=header"
3. Should see JSON response with data

**Option B: Direct URL**
1. Open: `http://localhost:3000/api/cms?section=header`
2. Should see JSON response:
```json
{
  "success": true,
  "content": [
    {
      "id": 1,
      "section": "header",
      "content_key": "site_name",
      "content_value": "JAMIA DINIA MOULVIBAZAR",
      ...
    }
  ]
}
```

**If you see error**:
- Check if database connection works
- Check if table exists
- Check console for errors

---

### **Step 4: Check Browser Console**

1. Open homepage: `http://localhost:3000`
2. Open DevTools (F12)
3. Go to Console tab
4. Look for errors like:
   - `Failed to fetch`
   - `Network error`
   - `Error fetching header CMS content`

**If you see fetch errors**:
- Development server might not be running
- API route might have issues
- Database connection failed

---

### **Step 5: Check Network Tab**

1. Open homepage
2. Open DevTools → Network tab
3. Filter by "cms"
4. Look for request to `/api/cms?section=header`

**Should see**:
- Status: 200 (green)
- Response: JSON with content array
- Type: fetch

**If Status is 500**:
- Server error, check terminal/console logs
- Database connection issue
- Check `lib/db.ts` configuration

**If Status is 404**:
- API route not found
- Check file exists: `app/api/cms/route.ts`

---

### **Step 6: Hard Refresh**

Sometimes browser cache causes issues:

**Windows/Linux**: `Ctrl + Shift + R`  
**Mac**: `Cmd + Shift + R`

Or clear browser cache completely.

---

## 🔍 Common Issues & Solutions

### **Issue 1: Table Doesn't Exist**

**Symptom**: API returns error "Table 'cms_content' doesn't exist"

**Solution**:
```sql
-- Run the SQL file
-- File: database/cms_content.sql
-- In phpMyAdmin: Import → Choose file → Go
```

---

### **Issue 2: No Data in Table**

**Symptom**: API returns empty array `content: []`

**Solution**:
```sql
-- Insert default data
INSERT INTO cms_content (section, content_key, content_value) VALUES
('header', 'site_name', 'JAMIA DINIA MOULVIBAZAR'),
('header', 'tagline', 'We Give Education Free To Poor Students'),
('header', 'logo_url', ''),
('header', 'email', '[email protected]'),
('header', 'phone', '+880 1234-567890');
```

---

### **Issue 3: API Not Working**

**Symptom**: Fetch fails or 404 error

**Check**:
1. Development server running? `npm run dev`
2. Port 3000 accessible?
3. File exists: `app/api/cms/route.ts`

**Solution**:
```bash
# Restart development server
npm run dev

# Or
# Check if port is in use
netstat -ano | findstr :3000
```

---

### **Issue 4: Database Connection Failed**

**Symptom**: 500 error, console shows DB error

**Check `lib/db.ts`**:
```typescript
const pool = mysql.createPool({
  host: 'localhost',      // ✅ Correct?
  user: 'root',           // ✅ Your username?
  password: '',           // ✅ Your password?
  database: 'jamia_db',   // ✅ Correct database name?
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

**Test Connection**:
```bash
# Open MySQL command line
mysql -u root -p

# Select database
USE jamia_db;

# Check tables
SHOW TABLES;
```

---

### **Issue 5: Browser Caching Old Data**

**Symptom**: Changes saved in admin but not showing

**Solution**:
1. Hard refresh: `Ctrl + Shift + R`
2. Clear browser cache
3. Open in incognito/private mode
4. Try different browser

---

### **Issue 6: React Component Not Re-rendering**

**Symptom**: API works but UI doesn't update

**Check `components/Header.tsx`**:
```typescript
// Should have this useEffect
useEffect(() => {
  const fetchCMSContent = async () => {
    try {
      const response = await fetch('/api/cms?section=header');
      const data = await response.json();
      
      if (data.success) {
        // Parse and set content
        setCmsContent(contentObj);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  fetchCMSContent();
}, []);
```

---

## 🧪 Testing Checklist

### **1. Database**
- [ ] Table `cms_content` exists
- [ ] Table has data (not empty)
- [ ] Header section has ~9 rows
- [ ] `content_value` column not null

### **2. API**
- [ ] `/api/cms?section=header` returns 200
- [ ] Response has `success: true`
- [ ] Response has `content` array
- [ ] Content array not empty

### **3. Frontend**
- [ ] No errors in browser console
- [ ] Network tab shows successful fetch
- [ ] Header component has CMS code
- [ ] Page refreshed after changes

### **4. Admin Panel**
- [ ] Can access `/admin/cms/header`
- [ ] Can edit and save content
- [ ] Success message shown on save
- [ ] Data saved in database

---

## 🚀 Step-by-Step Fix

### **Complete Fresh Setup**:

1. **Database Setup**:
```sql
-- In phpMyAdmin or MySQL:

-- 1. Select database
USE jamia_db;

-- 2. Drop table if exists (CAREFUL!)
DROP TABLE IF EXISTS cms_content;

-- 3. Create table
CREATE TABLE cms_content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  section VARCHAR(50) NOT NULL,
  content_key VARCHAR(100) NOT NULL,
  content_value TEXT,
  content_type ENUM('text', 'textarea', 'html', 'image', 'json') DEFAULT 'text',
  order_index INT DEFAULT 0,
  updated_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_section_key (section, content_key)
);

-- 4. Insert data
INSERT INTO cms_content (section, content_key, content_value, content_type) VALUES
('header', 'site_name', 'JAMIA DINIA MOULVIBAZAR', 'text'),
('header', 'tagline', 'We Give Education Free To Poor Students', 'text'),
('header', 'logo_url', '', 'image'),
('header', 'email', '[email protected]', 'text'),
('header', 'phone', '+880 1234-567890', 'text'),
('header', 'whatsapp_url', 'https://wa.link/h3fxkx', 'text'),
('header', 'show_top_bar', 'true', 'text'),
('header', 'show_donate_button', 'true', 'text'),
('header', 'donate_url', '/donate', 'text');

-- 5. Verify
SELECT * FROM cms_content WHERE section = 'header';
```

2. **Restart Dev Server**:
```bash
# Stop current server (Ctrl + C)
# Start again
npm run dev
```

3. **Test API**:
- Open: `http://localhost:3000/test-cms-api.html`
- Should see success message with data

4. **Test Frontend**:
- Open: `http://localhost:3000`
- Hard refresh: `Ctrl + Shift + R`
- Check if header loads

5. **Test Admin**:
- Login to admin
- Go to: `/admin/cms/header`
- Change site name to "TEST"
- Click Save
- Refresh homepage
- Should see "TEST" in header

---

## 📊 Verification Commands

### **Check Database**:
```sql
-- Count records
SELECT COUNT(*) FROM cms_content;

-- View all header content
SELECT content_key, content_value FROM cms_content WHERE section = 'header';

-- Check specific field
SELECT content_value FROM cms_content WHERE section = 'header' AND content_key = 'site_name';
```

### **Check Files**:
```bash
# Check if files exist
dir app\api\cms\route.ts
dir database\cms_content.sql
dir components\Header.tsx
```

---

## 🆘 Still Not Working?

### **Debug Mode**:

Add console logs to `components/Header.tsx`:

```typescript
useEffect(() => {
  const fetchCMSContent = async () => {
    console.log('🔄 Fetching CMS content...');
    
    try {
      const response = await fetch('/api/cms?section=header');
      console.log('📡 Response status:', response.status);
      
      const data = await response.json();
      console.log('📦 Data received:', data);
      
      if (data.success) {
        console.log('✅ Content items:', data.content.length);
        // ... rest of code
      } else {
        console.error('❌ API returned error:', data.error);
      }
    } catch (error) {
      console.error('💥 Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };
  
  fetchCMSContent();
}, []);
```

Then check browser console for detailed logs.

---

## 📝 Quick Test Script

Create `test-db-connection.php` in project root:

```php
<?php
$conn = new mysqli('localhost', 'root', '', 'jamia_db');

if ($conn->connect_error) {
    die("❌ Connection failed: " . $conn->connect_error);
}

echo "✅ Database connected!\n\n";

$result = $conn->query("SELECT * FROM cms_content WHERE section = 'header'");

if ($result) {
    echo "📊 Header Content:\n";
    echo "==================\n";
    while ($row = $result->fetch_assoc()) {
        echo $row['content_key'] . " = " . $row['content_value'] . "\n";
    }
} else {
    echo "❌ Query failed: " . $conn->error;
}

$conn->close();
?>
```

Run: `php test-db-connection.php`

---

## ✅ Success Indicators

When everything works:

1. **Database**: ✅ Has data
2. **API**: ✅ Returns 200 with content
3. **Console**: ✅ No errors
4. **Network**: ✅ Successful fetch
5. **Homepage**: ✅ Shows CMS content
6. **Admin**: ✅ Can save changes
7. **Updates**: ✅ Appear after refresh

---

**If still stuck, provide**:
1. Browser console errors
2. Network tab screenshot
3. Database query results
4. Terminal/server logs
