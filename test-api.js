// Quick API test script
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'jamia-dinia-secure-secret-key-change-in-production-xyz789';

// Generate test token
const token = jwt.sign(
  { id: 1, email: 'admin@jamiadinia.com', role: 'super_admin' },
  JWT_SECRET,
  { expiresIn: '7d' }
);

console.log('✅ Generated test token:');
console.log(token);
console.log('\n📋 Use this in your browser console:');
console.log(`localStorage.setItem('adminToken', '${token}');`);
console.log('\n🧪 Test API calls:');
console.log(`
// Test GET
fetch('/api/news?status=all', {
  headers: { 'Authorization': 'Bearer ${token}' }
}).then(r => r.json()).then(console.log);

// Test POST
fetch('/api/news', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ${token}',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Test Post',
    excerpt: 'Test excerpt',
    content: 'Test content here',
    category: 'Test',
    status: 'draft'
  })
}).then(r => r.json()).then(console.log);
`);
