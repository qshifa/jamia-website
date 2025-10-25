// Create admin user for XAMPP testing
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function createAdmin() {
  console.log('🔧 Creating admin user...\n');

  try {
    // XAMPP default configuration
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'jamiadinia_db',
      port: 3306,
    });

    console.log('✅ Connected to database\n');

    // Check if admin already exists
    const [existing] = await connection.query(
      'SELECT id, email FROM admin_users WHERE email = ?',
      ['admin@jamiadinia.com']
    );

    if (existing.length > 0) {
      console.log('⚠️  Admin user already exists!');
      console.log('   Email: admin@jamiadinia.com');
      console.log('\n🔄 Updating password to: admin123\n');

      const hashedPassword = await bcrypt.hash('admin123', 10);
      await connection.query(
        'UPDATE admin_users SET password = ?, status = ? WHERE email = ?',
        [hashedPassword, 'active', 'admin@jamiadinia.com']
      );

      console.log('✅ Password updated successfully!');
    } else {
      console.log('📝 Creating new admin user...\n');

      const hashedPassword = await bcrypt.hash('admin123', 10);

      await connection.query(
        `INSERT INTO admin_users (name, email, password, role, status) 
         VALUES (?, ?, ?, ?, ?)`,
        ['Super Admin', 'admin@jamiadinia.com', hashedPassword, 'super_admin', 'active']
      );

      console.log('✅ Admin user created successfully!');
    }

    console.log('\n📋 Login Credentials:');
    console.log('   URL: http://localhost:3000/admin');
    console.log('   Email: admin@jamiadinia.com');
    console.log('   Password: admin123');
    console.log('\n⚠️  IMPORTANT: Change this password in production!\n');

    await connection.end();

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n🔧 Make sure:');
    console.log('   1. MySQL is running in XAMPP');
    console.log('   2. Database "jamiadinia_db" exists');
    console.log('   3. Schema has been imported\n');
  }
}

createAdmin();
