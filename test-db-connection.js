// Quick database connection test for XAMPP
const mysql = require('mysql2/promise');

async function testConnection() {
  console.log('🔍 Testing database connection...\n');
  
  // XAMPP default configuration
  const config = {
    host: 'localhost',
    user: 'root',
    password: '',
    port: 3306,
  };

  console.log('Configuration:');
  console.log(`  Host: ${config.host}`);
  console.log(`  User: ${config.user}`);
  console.log(`  Port: ${config.port}\n`);

  try {
    // Test MySQL connection
    console.log('📡 Connecting to MySQL...');
    const connection = await mysql.createConnection(config);
    console.log('✅ MySQL connection successful!\n');

    // Check if database exists
    console.log('🔍 Checking for database...');
    const [databases] = await connection.query(
      "SHOW DATABASES LIKE 'jamiadinia_db'"
    );

    if (databases.length === 0) {
      console.log('❌ Database "jamiadinia_db" does not exist');
      console.log('\n📋 To create it:');
      console.log('   1. Open phpMyAdmin: http://localhost/phpmyadmin');
      console.log('   2. Click "New" to create database');
      console.log('   3. Name: jamiadinia_db');
      console.log('   4. Collation: utf8mb4_unicode_ci');
      console.log('   5. Click "Create"');
      console.log('   6. Go to "Import" tab');
      console.log('   7. Choose file: database-schema.sql');
      console.log('   8. Click "Go"\n');
    } else {
      console.log('✅ Database "jamiadinia_db" exists!\n');

      // Connect to the database
      await connection.query('USE jamiadinia_db');

      // Check tables
      console.log('🔍 Checking tables...');
      const [tables] = await connection.query('SHOW TABLES');
      
      if (tables.length === 0) {
        console.log('❌ No tables found in database');
        console.log('\n📋 Import schema:');
        console.log('   1. Open phpMyAdmin: http://localhost/phpmyadmin');
        console.log('   2. Select "jamiadinia_db"');
        console.log('   3. Go to "Import" tab');
        console.log('   4. Choose file: database-schema.sql');
        console.log('   5. Click "Go"\n');
      } else {
        console.log(`✅ Found ${tables.length} tables:`);
        tables.forEach((table, index) => {
          console.log(`   ${index + 1}. ${Object.values(table)[0]}`);
        });
        console.log('');

        // Check admin user
        console.log('🔍 Checking admin user...');
        const [users] = await connection.query(
          'SELECT id, name, email, role, status FROM admin_users'
        );

        if (users.length === 0) {
          console.log('❌ No admin user found');
          console.log('\n📋 Create admin user:');
          console.log('   Run: node create-admin.js');
          console.log('   Or use phpMyAdmin to insert into admin_users table\n');
        } else {
          console.log(`✅ Found ${users.length} admin user(s):`);
          users.forEach((user) => {
            console.log(`   - ${user.name} (${user.email}) - ${user.role} - ${user.status}`);
          });
          console.log('');
        }

        // Check sample data
        console.log('📊 Database statistics:');
        const [newsCount] = await connection.query('SELECT COUNT(*) as count FROM news_posts');
        const [noticesCount] = await connection.query('SELECT COUNT(*) as count FROM notices');
        const [admissionsCount] = await connection.query('SELECT COUNT(*) as count FROM admissions');
        const [messagesCount] = await connection.query('SELECT COUNT(*) as count FROM contact_messages');
        
        console.log(`   News Posts: ${newsCount[0].count}`);
        console.log(`   Notices: ${noticesCount[0].count}`);
        console.log(`   Admissions: ${admissionsCount[0].count}`);
        console.log(`   Messages: ${messagesCount[0].count}`);
        console.log('');

        console.log('🎉 Database is fully configured!');
        console.log('✅ You can now test the website at: http://localhost:3000\n');
      }
    }

    await connection.end();

  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Make sure XAMPP MySQL is running (green in control panel)');
    console.log('   2. Check .env file has correct settings:');
    console.log('      DB_HOST=localhost');
    console.log('      DB_USER=root');
    console.log('      DB_PASSWORD=');
    console.log('      DB_PORT=3306');
    console.log('   3. Try accessing phpMyAdmin: http://localhost/phpmyadmin\n');
  }
}

testConnection();
