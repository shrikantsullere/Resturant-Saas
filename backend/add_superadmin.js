const bcrypt = require('bcryptjs');
const pool = require('./src/database/connection');

const addSuperadmin = async () => {
  try {
    console.log('Adding superadmin role and user...');

    // 1. Insert superadmin role if not exists
    await pool.execute(
      'INSERT IGNORE INTO roles (role_name, description) VALUES (?, ?)',
      ['superadmin', 'Global Platform Administrator']
    );

    console.log('Superadmin role added.');

    // 2. Get the role_id for superadmin
    const [rows] = await pool.execute('SELECT id FROM roles WHERE role_name = ?', ['superadmin']);
    if (rows.length === 0) {
      throw new Error('Failed to retrieve superadmin role id.');
    }
    const roleId = rows[0].id;

    // 3. Insert superadmin user if not exists
    const passwordHash = await bcrypt.hash('Superadmin@123', 10);
    
    // Check if user already exists
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', ['superadmin@kiaanpos.com']);
    
    if (existing.length === 0) {
      await pool.execute(
        'INSERT INTO users (full_name, email, password, role_id, status) VALUES (?, ?, ?, ?, "active")',
        ['Super Admin', 'superadmin@kiaanpos.com', passwordHash, roleId]
      );
      console.log('Superadmin user added successfully.');
    } else {
      console.log('Superadmin user already exists. Updating password and role...');
      await pool.execute(
        'UPDATE users SET password = ?, role_id = ? WHERE email = ?',
        [passwordHash, roleId, 'superadmin@kiaanpos.com']
      );
      console.log('Superadmin user updated.');
    }

    console.log('Done!');
    process.exit(0);
  } catch (err) {
    console.error('Failed to add superadmin:', err.message);
    process.exit(1);
  }
};

addSuperadmin();
