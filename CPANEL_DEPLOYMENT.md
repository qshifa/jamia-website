# cPanel Deployment Guide with MySQL

## 📋 Pre-Deployment Checklist

### 1. **Server Requirements**
- ✅ cPanel hosting account
- ✅ Node.js 18+ support
- ✅ MySQL database access
- ✅ SSH access (recommended)
- ✅ Domain pointed to hosting

### 2. **Database Setup**
- ✅ Create MySQL database
- ✅ Create database user
- ✅ Assign user to database
- ✅ Import schema

---

## 🗄️ Step 1: MySQL Database Setup

### Create Database in cPanel

1. **Log into cPanel**
2. **Navigate to MySQL® Databases**
3. **Create New Database**
   - Database name: `jamiadinia_db`
   - Click "Create Database"

4. **Create Database User**
   - Username: `jamiadinia_user`
   - Password: Generate strong password
   - Click "Create User"

5. **Add User to Database**
   - Select user: `jamiadinia_user`
   - Select database: `jamiadinia_db`
   - Check "ALL PRIVILEGES"
   - Click "Make Changes"

### Import Database Schema

1. **Go to phpMyAdmin** in cPanel
2. **Select your database** (`jamiadinia_db`)
3. **Click "Import" tab**
4. **Choose file**: Upload `database-schema.sql`
5. **Click "Go"** to import

---

## 🔧 Step 2: Environment Configuration

### Create `.env` File

```bash
# Database Configuration
DB_HOST=localhost
DB_USER=jamiadinia_user
DB_PASSWORD=your_strong_password_here
DB_NAME=jamiadinia_db
DB_PORT=3306

# Authentication
JWT_SECRET=generate-a-random-secure-key-here
ADMIN_EMAIL=admin@jamiadinia.com
ADMIN_PASSWORD=change-this-password

# Email Configuration (cPanel Email)
SMTP_HOST=mail.your-domain.com
SMTP_PORT=465
SMTP_USER=[email protected]
SMTP_PASSWORD=your_email_password
SMTP_SECURE=true

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://jamiadinia.com
NODE_ENV=production
```

### Generate JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 📦 Step 3: Build & Deploy

### Option A: Deploy via SSH (Recommended)

```bash
# 1. Connect to cPanel via SSH
ssh username@your-server.com

# 2. Navigate to public_html
cd public_html

# 3. Clone or upload your project
git clone your-repo-url jamiadinia
cd jamiadinia

# 4. Install dependencies
npm install

# 5. Create .env file
nano .env
# Paste your environment variables

# 6. Build the application
npm run build

# 7. Start with PM2 (for persistent running)
npm install -g pm2
pm2 start npm --name "jamiadinia" -- start
pm2 save
pm2 startup
```

### Option B: Deploy via File Manager

1. **Build locally**:
```bash
npm install
npm run build
```

2. **Upload files via cPanel File Manager**:
   - Upload entire project folder
   - Extract if zipped
   - Upload `.env` file separately

3. **Set up Node.js App in cPanel**:
   - Go to "Setup Node.js App"
   - Application root: `/public_html/jamiadinia`
   - Application URL: `https://jamiadinia.com`
   - Application startup file: `server.js` (create this)
   - Click "Create"

---

## 🚀 Step 4: Setup Node.js Application

### Create `server.js` for cPanel

```javascript
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
```

### Update `package.json`

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "node server.js",
    "pm2": "pm2 start server.js --name jamiadinia"
  }
}
```

---

## 🔐 Step 5: Security Configuration

### 1. **Secure Database**
```sql
-- Change default admin password
UPDATE admin_users 
SET password = '$2a$10$NEW_HASHED_PASSWORD' 
WHERE email = 'admin@jamiadinia.com';
```

### 2. **File Permissions**
```bash
chmod 755 public_html/jamiadinia
chmod 644 .env
chmod 755 node_modules
```

### 3. **SSL Certificate**
- Enable AutoSSL in cPanel
- Or install Let's Encrypt certificate
- Force HTTPS redirect

### 4. **htaccess Configuration**

Create `.htaccess`:
```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Node.js Proxy
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
```

---

## 📧 Step 6: Email Configuration

### Setup cPanel Email

1. **Create Email Account**
   - Go to "Email Accounts" in cPanel
   - Create: `[email protected]`
   - Set strong password

2. **Configure SMTP**
   - Use cPanel mail server
   - Port: 465 (SSL) or 587 (TLS)
   - Authentication: Yes

3. **Test Email Sending**
```bash
# Use Node.js script or test via admin panel
```

---

## 🧪 Step 7: Testing

### 1. **Test Database Connection**
```bash
# Via SSH
mysql -u jamiadinia_user -p jamiadinia_db
SHOW TABLES;
```

### 2. **Test Admin Login**
- Visit: `https://jamiadinia.com/admin`
- Login with: `admin@jamiadinia.com` / `admin123`
- Change password immediately!

### 3. **Test API Endpoints**
```bash
curl https://jamiadinia.com/api/news
curl https://jamiadinia.com/api/notices
```

### 4. **Test Forms**
- Submit admission form
- Send contact message
- Check database for entries

---

## 🔄 Step 8: Automatic Backups

### Database Backup Script

Create `backup-db.sh`:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/username/backups"
DB_NAME="jamiadinia_db"
DB_USER="jamiadinia_user"
DB_PASS="your_password"

mkdir -p $BACKUP_DIR

mysqldump -u $DB_USER -p$DB_PASS $DB_NAME > $BACKUP_DIR/jamiadinia_$DATE.sql

# Keep only last 7 days
find $BACKUP_DIR -name "jamiadinia_*.sql" -mtime +7 -delete
```

### Setup Cron Job in cPanel

1. Go to "Cron Jobs"
2. Add new cron:
   - Minute: 0
   - Hour: 2
   - Day: *
   - Month: *
   - Weekday: *
   - Command: `/home/username/backup-db.sh`

---

## 📊 Step 9: Monitoring

### PM2 Monitoring

```bash
# View logs
pm2 logs jamiadinia

# Monitor in real-time
pm2 monit

# Restart app
pm2 restart jamiadinia

# View status
pm2 status
```

### Setup Error Logging

Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'jamiadinia',
    script: 'server.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    error_file: 'logs/err.log',
    out_file: 'logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm Z',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};
```

---

## 🐛 Troubleshooting

### Common Issues

**1. Database Connection Failed**
```bash
# Check credentials
cat .env | grep DB_

# Test connection
mysql -u jamiadinia_user -p -h localhost jamiadinia_db
```

**2. Node.js App Won't Start**
```bash
# Check Node version
node --version  # Should be 18+

# Check logs
pm2 logs
cat logs/err.log
```

**3. API Routes Not Working**
```bash
# Check .htaccess
# Ensure mod_rewrite is enabled
# Check Node.js app is running
pm2 status
```

**4. Permission Errors**
```bash
# Fix permissions
chmod -R 755 /home/username/public_html/jamiadinia
chown -R username:username /home/username/public_html/jamiadinia
```

---

## 🔄 Updates & Maintenance

### Deploy Updates

```bash
# Via SSH
cd /home/username/public_html/jamiadinia

# Pull latest code
git pull origin main

# Install new dependencies
npm install

# Rebuild
npm run build

# Restart app
pm2 restart jamiadinia
```

### Database Migrations

```sql
-- Add new columns/tables
ALTER TABLE admissions ADD COLUMN notes TEXT;

-- Update existing data
UPDATE site_settings SET setting_value = 'new_value' WHERE setting_key = 'key';
```

---

## 📱 Performance Optimization

### 1. **Enable Gzip Compression**

Add to `.htaccess`:
```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

### 2. **Browser Caching**

```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### 3. **CDN Setup** (Optional)

- Use Cloudflare for CDN
- Configure in cPanel
- Enable caching rules

---

## ✅ Post-Deployment Checklist

- [ ] Database created and schema imported
- [ ] `.env` file configured
- [ ] Application built successfully
- [ ] Node.js app running (PM2)
- [ ] Admin login working
- [ ] All API endpoints responding
- [ ] Forms submitting to database
- [ ] Email sending working
- [ ] SSL certificate active
- [ ] Backups scheduled
- [ ] Monitoring setup
- [ ] Performance optimized
- [ ] Security hardened
- [ ] Default passwords changed

---

## 🆘 Support Resources

- **cPanel Documentation**: https://docs.cpanel.net
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **MySQL Documentation**: https://dev.mysql.com/doc
- **PM2 Guide**: https://pm2.keymetrics.io/docs

---

**Deployment Status**: Ready for Production ✅  
**Last Updated**: October 2024  
**Version**: 1.0.0
