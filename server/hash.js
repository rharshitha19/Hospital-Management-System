/*const bcrypt = require('bcrypt');

async function hashPassword() {
  const plainPassword = 'superadmin123@#';
  const hash = await bcrypt.hash(plainPassword, 10);
  console.log('Hashed password:', hash);
}

hashPassword();*/
// hash.js
const bcrypt = require('bcrypt');

async function generateHash(password) {
  const hashed = await bcrypt.hash(password, 10);
  console.log('Paste this hash in your DB:');
  console.log(hashed);
}

generateHash('admin123'); // 👈 You can change 'admin123' to any password

