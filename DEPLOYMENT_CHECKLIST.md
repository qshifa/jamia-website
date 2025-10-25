# 🚀 Deployment Checklist - Jamia Dinia Website

**Quick Reference Guide for Production Deployment**

---

## ✅ Pre-Deployment Checklist

### **1. Code Quality** ✅ COMPLETE
- [x] All ESLint errors fixed
- [x] TypeScript compilation successful
- [x] Production build passes (`npm run build`)
- [x] No console errors in browser
- [x] All features tested locally

### **2. Environment Setup** ⚠️ REQUIRED
- [ ] Production `.env` file created
- [ ] JWT_SECRET changed to strong random value
- [ ] Database credentials configured
- [ ] SMTP settings configured
- [ ] Site URL updated

### **3. Database** ⚠️ REQUIRED
- [ ] Production database created
- [ ] Schema imported (`database-schema.sql`)
- [ ] Admin user created
- [ ] Database connection tested
- [ ] Backup system configured

### **4. Security** ⚠️ REQUIRED
- [ ] Default admin password changed
- [ ] JWT_SECRET is strong and unique
- [ ] SSL certificate installed
- [ ] HTTPS enforced
- [ ] Security headers configured

### **5. Performance** 📋 RECOMMENDED
- [ ] CDN configured for static assets
- [ ] Image optimization enabled
- [ ] Caching strategy implemented
- [ ] Database indexes verified
- [ ] Connection pooling configured

### **6. Monitoring** 📋 RECOMMENDED
- [ ] Error tracking setup (Sentry)
- [ ] Analytics configured (Google Analytics)
- [ ] Uptime monitoring active
- [ ] Log aggregation setup
- [ ] Alert notifications configured

---

## 🔧 Step-by-Step Deployment

### **Phase 1: Database Setup** (30 minutes)

#### **Step 1.1: Create Database**
```bash
# SSH into your server
ssh user@your-server.com

# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE jamiadinia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Create database user (recommended)
CREATE USER 'jamiadinia_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON jamiadinia_db.* TO 'jamiadinia_user'@'localhost';
FLUSH PRIVILEGES;

EXIT;
```

#### **Step 1.2: Import Schema**
```bash
# Upload database-schema.sql to server
scp database-schema.sql user@your-server.com:/tmp/

# Import schema
mysql -u jamiadinia_user -p jamiadinia_db < /tmp/database-schema.sql

# Verify tables
mysql -u jamiadinia_user -p jamiadinia_db -e "SHOW TABLES;"
```

#### **Step 1.3: Create Admin User**
```bash
# Generate password hash
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('your_secure_password', 10));"

# Insert admin user
mysql -u jamiadinia_user -p jamiadinia_db

INSERT INTO admin_users (name, email, password, role, status) 
VALUES ('Admin', 'admin@jamiadinia.com', 'PASTE_HASH_HERE', 'super_admin', 'active');

EXIT;
```

---

### **Phase 2: Environment Configuration** (15 minutes)

#### **Step 2.1: Create Production .env**
```bash
# On your server
cd /path/to/jamia-dinia
nano .env
```

#### **Step 2.2: Configure Variables**
```env
# Database Configuration
DB_HOST=localhost
DB_USER=jamiadinia_user
DB_PASSWORD=your_strong_database_password
DB_NAME=jamiadinia_db
DB_PORT=3306

# Authentication (CHANGE THIS!)
JWT_SECRET=generate_a_very_long_random_string_here_min_32_chars

# Admin Credentials
ADMIN_EMAIL=admin@jamiadinia.com
ADMIN_PASSWORD=your_secure_admin_password

# Email Configuration
SMTP_HOST=mail.jamiadinia.com
SMTP_PORT=465
SMTP_USER=noreply@jamiadinia.com
SMTP_PASSWORD=your_email_password

# Site URL (UPDATE THIS!)
NEXT_PUBLIC_SITE_URL=https://jamiadinia.com

# Upload Directory
UPLOAD_DIR=/public/uploads
```

#### **Step 2.3: Generate Strong JWT Secret**
```bash
# Generate random secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Copy output and paste into .env as JWT_SECRET
```

---

### **Phase 3: Application Deployment** (30 minutes)

#### **Option A: Deploy to VPS/Dedicated Server**

**Step 3.1: Install Dependencies**
```bash
# Install Node.js (if not installed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should be 18+
npm --version
```

**Step 3.2: Upload Code**
```bash
# From local machine
cd /path/to/local/jamia
npm run build  # Build locally first

# Upload to server (excluding node_modules)
rsync -avz --exclude 'node_modules' --exclude '.next' \
  ./ user@your-server.com:/var/www/jamiadinia/
```

**Step 3.3: Install & Build on Server**
```bash
# SSH into server
ssh user@your-server.com
cd /var/www/jamiadinia

# Install dependencies
npm install --production

# Build application
npm run build

# Test
npm start
# Visit http://your-server-ip:3000
```

**Step 3.4: Setup PM2 (Process Manager)**
```bash
# Install PM2
sudo npm install -g pm2

# Start application
pm2 start npm --name "jamiadinia" -- start

# Configure auto-restart
pm2 startup
pm2 save

# Monitor
pm2 status
pm2 logs jamiadinia
```

**Step 3.5: Configure Nginx**
```bash
# Install Nginx
sudo apt-get install nginx

# Create config
sudo nano /etc/nginx/sites-available/jamiadinia
```

```nginx
server {
    listen 80;
    server_name jamiadinia.com www.jamiadinia.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/jamiadinia /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**Step 3.6: Setup SSL (Let's Encrypt)**
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d jamiadinia.com -d www.jamiadinia.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

#### **Option B: Deploy to cPanel**

**Step 3.1: Build Locally**
```bash
cd /path/to/jamia
npm run build
```

**Step 3.2: Upload Files**
1. Login to cPanel
2. Go to File Manager
3. Navigate to `public_html` or subdomain folder
4. Upload all files except:
   - `node_modules/` (will install on server)
   - `.git/`
   - `.env` (create separately)

**Step 3.3: Setup Node.js App**
1. Go to "Setup Node.js App" in cPanel
2. Create new application:
   - Node.js version: 18.x
   - Application mode: Production
   - Application root: `/home/username/public_html`
   - Application URL: `https://jamiadinia.com`
   - Application startup file: `node_modules/next/dist/bin/next`
   - Application command: `start`

3. Click "Create"

**Step 3.4: Install Dependencies**
```bash
# In cPanel terminal
cd /home/username/public_html
npm install --production
```

**Step 3.5: Configure .htaccess**
```apache
RewriteEngine On
RewriteRule ^$ http://127.0.0.1:PORT/ [P,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://127.0.0.1:PORT/$1 [P,L]
```
(Replace PORT with the port assigned by cPanel)

---

### **Phase 4: Post-Deployment** (30 minutes)

#### **Step 4.1: Verify Deployment**
```bash
# Test homepage
curl https://jamiadinia.com

# Test API
curl https://jamiadinia.com/api/news

# Test admin login
# Visit: https://jamiadinia.com/admin
```

#### **Step 4.2: Test All Features**
- [ ] Homepage loads correctly
- [ ] All public pages accessible
- [ ] Admin login works
- [ ] Dashboard displays statistics
- [ ] CRUD operations work
- [ ] Forms submit successfully
- [ ] Images display correctly
- [ ] Mobile responsive works

#### **Step 4.3: Setup Monitoring**
```bash
# Install monitoring tools
npm install -g pm2
pm2 install pm2-logrotate

# Configure alerts
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 30
```

#### **Step 4.4: Configure Backups**
```bash
# Create backup script
nano /home/scripts/backup-jamiadinia.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/backups/jamiadinia"

# Backup database
mysqldump -u jamiadinia_user -p'password' jamiadinia_db > $BACKUP_DIR/db_$DATE.sql

# Backup files
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /var/www/jamiadinia

# Keep only last 30 days
find $BACKUP_DIR -type f -mtime +30 -delete

echo "Backup completed: $DATE"
```

```bash
# Make executable
chmod +x /home/scripts/backup-jamiadinia.sh

# Add to crontab (daily at 2 AM)
crontab -e
0 2 * * * /home/scripts/backup-jamiadinia.sh
```

---

## 🔒 Security Hardening

### **1. Change Default Credentials**
```sql
-- Update admin password
UPDATE admin_users 
SET password = 'NEW_BCRYPT_HASH_HERE' 
WHERE email = 'admin@jamiadinia.com';
```

### **2. Configure Firewall**
```bash
# UFW (Ubuntu)
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw enable
```

### **3. Secure MySQL**
```bash
sudo mysql_secure_installation
```

### **4. Add Security Headers**
```nginx
# In Nginx config
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https: data: 'unsafe-inline' 'unsafe-eval';" always;
```

---

## 📊 Performance Optimization

### **1. Enable Caching**
```nginx
# In Nginx config
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### **2. Enable Compression**
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

### **3. Database Optimization**
```sql
-- Add indexes if not present
CREATE INDEX idx_news_status ON news_posts(status);
CREATE INDEX idx_notices_pinned ON notices(is_pinned);
CREATE INDEX idx_results_published ON exam_results(published);
```

---

## 🎯 Quick Commands Reference

### **Check Application Status**
```bash
pm2 status                    # PM2 status
pm2 logs jamiadinia          # View logs
pm2 restart jamiadinia       # Restart app
```

### **Database Operations**
```bash
mysql -u jamiadinia_user -p jamiadinia_db    # Login
mysqldump -u user -p db > backup.sql         # Backup
mysql -u user -p db < backup.sql             # Restore
```

### **Server Management**
```bash
sudo systemctl status nginx   # Nginx status
sudo systemctl restart nginx  # Restart Nginx
sudo certbot renew           # Renew SSL
```

---

## 📞 Support & Troubleshooting

### **Common Issues**

**Issue**: Application won't start
```bash
# Check logs
pm2 logs jamiadinia --lines 100

# Check port
netstat -tulpn | grep 3000

# Restart
pm2 restart jamiadinia
```

**Issue**: Database connection failed
```bash
# Test connection
mysql -u jamiadinia_user -p -h localhost jamiadinia_db

# Check .env file
cat .env | grep DB_
```

**Issue**: 502 Bad Gateway
```bash
# Check if app is running
pm2 status

# Check Nginx config
sudo nginx -t

# Restart services
pm2 restart jamiadinia
sudo systemctl restart nginx
```

---

## ✅ Final Verification

After deployment, verify:

- [ ] Website loads at https://jamiadinia.com
- [ ] SSL certificate is valid (green padlock)
- [ ] All pages load without errors
- [ ] Admin panel is accessible
- [ ] Login works with new credentials
- [ ] Forms submit successfully
- [ ] Images display correctly
- [ ] Mobile version works
- [ ] No console errors
- [ ] Database operations work
- [ ] Backups are running
- [ ] Monitoring is active

---

## 🎉 Deployment Complete!

Your Jamia Dinia website is now live and ready to serve the community!

**Next Steps**:
1. Train admin users
2. Add real content
3. Monitor performance
4. Collect user feedback
5. Plan future enhancements

---

**Document Version**: 1.0  
**Last Updated**: October 25, 2024  
**Status**: Ready for Production
