# 🚀 How to Deploy Next.js Website to cPanel - Complete Guide

**For Non-Technical Users** - Easy Step-by-Step Tutorial

---

## 📋 What You'll Need

Before starting, make sure you have:

1. ✅ **cPanel Hosting Account** (with Node.js support)
2. ✅ **Domain Name** (e.g., jamiadinia.com)
3. ✅ **Your Website Files** (the `jamia` folder)
4. ✅ **Database Access** (MySQL database)
5. ✅ **FTP/File Manager Access**

---

## ⚠️ Important: Check Your Hosting

**Not all cPanel hosting supports Next.js!**

### **What You Need**:
- ✅ Node.js version 18+ support
- ✅ SSH access (optional but helpful)
- ✅ Application Manager or Node.js Selector
- ✅ At least 1GB RAM
- ✅ MySQL database

### **Recommended Hosting Providers** (that support Next.js):
- Hostinger (Business/Cloud plans)
- A2 Hosting (Turbo plans)
- SiteGround (Cloud plans)
- Cloudways
- DigitalOcean + cPanel

**If your current hosting doesn't support Node.js, you'll need to upgrade or change hosting.**

---

## 🎯 Deployment Methods

There are 2 main ways to deploy:

### **Method 1: Export as Static Site** ⭐ EASIEST
- ✅ Works on ANY hosting (even basic cPanel)
- ✅ No Node.js required
- ✅ Fast and simple
- ❌ Some features won't work (API routes, server-side rendering)

### **Method 2: Full Next.js Deployment** 🔧 ADVANCED
- ✅ All features work
- ✅ Server-side rendering
- ✅ API routes work
- ❌ Requires Node.js hosting
- ❌ More complex setup

**I recommend Method 1 for beginners!**

---

# 📘 METHOD 1: Static Site Export (RECOMMENDED)

This is the **easiest way** and works on any hosting!

---

## Step 1: Prepare Your Website Files

### **A. Update Your Package.json**

1. Open `package.json` file in your `jamia` folder
2. Find the `"scripts"` section
3. Add this line:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "export": "next build && next export"
}
```

### **B. Create Next.js Config File**

1. Open `next.config.js` file (create if it doesn't exist)
2. Replace content with:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
```

### **C. Build Your Website**

Open Command Prompt (Windows) or Terminal:

```bash
# Go to your project folder
cd C:\xampp\htdocs\jamia

# Install dependencies
npm install

# Build the static site
npm run build
```

This will create an `out` folder with your static website!

---

## Step 2: Upload Files to cPanel

### **Option A: Using File Manager** (Easiest)

1. **Login to cPanel**
   - Go to: `yourdomain.com/cpanel`
   - Enter your username and password

2. **Open File Manager**
   - Find "File Manager" icon
   - Click it

3. **Navigate to public_html**
   - Click on `public_html` folder
   - This is where your website files go

4. **Upload Files**
   - Click "Upload" button at top
   - Select all files from the `out` folder
   - **OR** compress `out` folder to ZIP first, upload ZIP, then extract in cPanel

5. **Extract ZIP (if you uploaded ZIP)**
   - Right-click on the ZIP file
   - Choose "Extract"
   - Delete the ZIP file after extraction

### **Option B: Using FTP** (Alternative)

1. **Download FileZilla** (free FTP software)
   - Go to: https://filezilla-project.org/
   - Download and install

2. **Get FTP Details from cPanel**
   - In cPanel, find "FTP Accounts"
   - Note your:
     - Host: ftp.yourdomain.com
     - Username: your FTP username
     - Password: your FTP password

3. **Connect with FileZilla**
   - Open FileZilla
   - Enter Host, Username, Password
   - Click "Quickconnect"

4. **Upload Files**
   - Left side: Your computer (find the `out` folder)
   - Right side: Server (`public_html` folder)
   - Drag all files from `out` folder to `public_html`

---

## Step 3: Setup Database

### **A. Create MySQL Database**

1. **In cPanel, find "MySQL Databases"**

2. **Create New Database**
   - Database Name: `jamia_db`
   - Click "Create Database"

3. **Create Database User**
   - Username: `jamia_user`
   - Password: Create a strong password
   - Click "Create User"

4. **Add User to Database**
   - Select the database: `jamia_db`
   - Select the user: `jamia_user`
   - Grant "ALL PRIVILEGES"
   - Click "Add"

5. **Note Down Details** (you'll need these):
   ```
   Database Name: your_cpanel_username_jamia_db
   Database User: your_cpanel_username_jamia_user
   Database Password: (password you created)
   Database Host: localhost
   ```

### **B. Import Database**

1. **In cPanel, find "phpMyAdmin"**

2. **Select Your Database**
   - Click on `your_cpanel_username_jamia_db`

3. **Import SQL File**
   - Click "Import" tab
   - Choose file: `setup-cms-database.sql`
   - Click "Go"

4. **Verify Tables Created**
   - You should see tables like: `cms_content`, `news`, `gallery`, etc.

---

## Step 4: Update Configuration Files

**IMPORTANT:** Static export won't have API routes. You'll need to either:

### **Option A: Use a Free Backend Service**
- Deploy API separately on Vercel/Netlify
- Update API URLs in your code

### **Option B: Keep Database Static**
- Export database content to JSON files
- Use static data (no admin panel)

**For full functionality, use Method 2 (Full Next.js Deployment)**

---

## Step 5: Configure Domain

1. **Check Domain Settings**
   - In cPanel, go to "Domains"
   - Make sure your domain points to `public_html`

2. **Setup SSL Certificate** (HTTPS)
   - In cPanel, find "SSL/TLS Status"
   - Enable "AutoSSL" for your domain
   - Wait a few minutes for certificate

3. **Force HTTPS** (Optional)
   - In cPanel, find ".htaccess" file in `public_html`
   - Add these lines at the top:

```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## Step 6: Test Your Website

1. **Visit Your Domain**
   - Go to: `https://yourdomain.com`

2. **Check Pages**
   - ✅ Homepage loads
   - ✅ About page works
   - ✅ Contact page works
   - ✅ Images display correctly
   - ✅ CSS/styling works

3. **Test Mobile**
   - Open on your phone
   - Check if responsive

---

# 🔧 METHOD 2: Full Next.js Deployment (ADVANCED)

**Only use this if your hosting supports Node.js!**

---

## Step 1: Check Node.js Support

1. **Login to cPanel**

2. **Look for "Setup Node.js App" or "Application Manager"**
   - If you don't see this, your hosting doesn't support Node.js
   - Contact your hosting provider

---

## Step 2: Upload Project Files

### **A. Prepare Files**

1. **Create a ZIP of your project**
   - Compress the entire `jamia` folder
   - **Exclude these folders** (add them to a new folder first):
     - `node_modules` (too large)
     - `.next` (will be rebuilt)
     - `out` (not needed)

2. **Upload ZIP via File Manager**
   - Login to cPanel
   - Go to File Manager
   - Navigate to your home directory (NOT public_html)
   - Create folder: `jamia-app`
   - Upload ZIP to `jamia-app`
   - Extract ZIP

### **B. Alternative: Use Git** (If Available)

If cPanel has Git Version Control:

1. In cPanel, find "Git Version Control"
2. Click "Create"
3. Clone your repository:
   ```
   Repository URL: https://github.com/yourusername/jamia.git
   ```

---

## Step 3: Setup Node.js Application

### **A. In cPanel**

1. **Find "Setup Node.js App"**

2. **Click "Create Application"**

3. **Fill in Details**:
   - **Node.js Version**: 18.x or higher
   - **Application Mode**: Production
   - **Application Root**: `jamia-app`
   - **Application URL**: `yourdomain.com` or subdomain
   - **Application Startup File**: `server.js` (we'll create this)

4. **Click "Create"**

---

## Step 4: Create Server File

### **A. Create server.js**

Create a new file `server.js` in your `jamia-app` folder:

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
  })
    .once('error', (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
```

---

## Step 5: Install Dependencies

### **A. Using Terminal in cPanel**

If you have SSH access:

```bash
# Navigate to your app
cd ~/jamia-app

# Install dependencies
npm install

# Build the application
npm run build

# Start the application (cPanel will handle this automatically)
npm start
```

### **B. Using cPanel Application Manager**

1. Go back to "Setup Node.js App"
2. Click on your application
3. Click "Run NPM Install"
4. Wait for installation
5. Click "Restart" button

---

## Step 6: Setup Environment Variables

### **A. Create .env.local File**

In your `jamia-app` folder, create `.env.local`:

```env
# Database
DATABASE_HOST=localhost
DATABASE_USER=your_cpanel_username_jamia_user
DATABASE_PASSWORD=your_database_password
DATABASE_NAME=your_cpanel_username_jamia_db

# NextAuth (if using authentication)
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-secret-key-here

# Other settings
NODE_ENV=production
```

### **B. Or Add in cPanel**

In "Setup Node.js App":
1. Click "Environment Variables"
2. Add each variable one by one

---

## Step 7: Setup Reverse Proxy

### **A. Create .htaccess in public_html**

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://localhost:PORT/$1 [P,L]

# Replace PORT with the port your Node.js app runs on
```

**Note**: Your hosting provider should configure this automatically if they support Node.js apps.

---

## Step 8: Start Application

1. **In cPanel Node.js App Manager**:
   - Click "Restart" button
   - Application status should show "Running"

2. **Check Logs**:
   - Click "Show Logs" to see any errors

3. **Test**:
   - Visit your domain
   - Everything should work!

---

# 🆘 Troubleshooting

## Common Issues

### **1. "500 Internal Server Error"**

**Solution**:
- Check file permissions (755 for folders, 644 for files)
- Check .htaccess file for errors
- Check error logs in cPanel

### **2. "CSS/Images Not Loading"**

**Solution**:
- Make sure you built the site first (`npm run build`)
- Check `next.config.js` has `images: { unoptimized: true }`
- Clear browser cache

### **3. "Database Connection Error"**

**Solution**:
- Double-check database credentials
- Make sure database user has all privileges
- Check if database host is `localhost` not `127.0.0.1`

### **4. "Node.js App Won't Start"**

**Solution**:
- Check Node.js version (must be 18+)
- Run `npm install` again
- Check application logs
- Make sure `server.js` exists

### **5. "404 Page Not Found on Refresh"**

**Solution**:
- Add this to `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

# 📞 Getting Help

## Check These First

1. **cPanel Error Logs**:
   - cPanel → "Errors"
   - Look for recent errors

2. **Application Logs** (Method 2):
   - Node.js App Manager → "Show Logs"

3. **Browser Console** (F12):
   - Check for JavaScript errors

## Contact Support

If you're stuck:
1. Contact your hosting provider's support
2. Mention: "I'm trying to deploy a Next.js application"
3. Ask if they support Node.js apps
4. Share specific error messages

---

# ✅ Post-Deployment Checklist

After deployment, verify:

- [ ] Website loads at your domain
- [ ] All pages work (About, Contact, etc.)
- [ ] Images display correctly
- [ ] CSS styling works
- [ ] Mobile responsive
- [ ] HTTPS/SSL working
- [ ] Forms work (Contact form)
- [ ] Admin panel accessible
- [ ] Database connected
- [ ] No console errors

---

# 🎯 Recommended Approach

**For Your Islamic Madrasa Website**:

### **Best Option: Use Vercel** (FREE & EASY)

Instead of cPanel, I recommend **Vercel** because:

1. ✅ **FREE Forever** for most sites
2. ✅ **Automatic Deployments** - Just push code
3. ✅ **Perfect for Next.js** - Made by Next.js creators
4. ✅ **SSL Certificate** - Automatic HTTPS
5. ✅ **Super Fast** - Global CDN
6. ✅ **Easy Setup** - 5 minutes
7. ✅ **Custom Domain** - Free to connect

### **How to Deploy on Vercel** (5 Steps):

1. **Create Account**: Go to https://vercel.com (free)
2. **Import Project**: Click "New Project"
3. **Upload Files**: Drag your `jamia` folder
4. **Deploy**: Click "Deploy" button
5. **Done!**: Your site is live at `yoursite.vercel.app`

**Connect Your Domain**:
- In Vercel → Settings → Domains
- Add your domain (jamiadinia.com)
- Update domain DNS (they'll show you how)

**For Database**: Use free MySQL from:
- PlanetScale (free tier)
- Or Railway (free tier)
- Update connection string in `.env`

---

# 📚 Additional Resources

## Video Tutorials
- Search YouTube: "Deploy Next.js to cPanel"
- Search YouTube: "Deploy Next.js to Vercel"

## Documentation
- Next.js Static Export: https://nextjs.org/docs/app/building-your-application/deploying/static-exports
- Vercel Deployment: https://vercel.com/docs

## Support
- Next.js Discord: https://nextjs.org/discord
- Vercel Support: https://vercel.com/support

---

# 🎊 Summary

**Easiest Path (Recommended)**:
1. ✅ Build static site: `npm run build`
2. ✅ Upload `out` folder to cPanel
3. ✅ Setup database
4. ✅ Enable SSL
5. ✅ Done!

**OR Even Better**:
1. ✅ Use Vercel (FREE)
2. ✅ Upload your project
3. ✅ Click Deploy
4. ✅ Add your domain
5. ✅ Done in 5 minutes!

**Choose what works best for you!** 🚀

---

**Need more help? Let me know which method you want to use, and I'll guide you through it step-by-step!** 😊
