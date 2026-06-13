const pool = require('./src/database/connection');

async function migrate() {
  try {
    console.log('Starting superadmin database updates...');

    // 1. Create superadmin_activity_logs
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS superadmin_activity_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        superadmin_id INT NOT NULL,
        action VARCHAR(255) NOT NULL,
        module VARCHAR(100) NOT NULL,
        target_id INT NULL,
        metadata JSON NULL,
        ip_address VARCHAR(45) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (superadmin_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    console.log('Table superadmin_activity_logs created or verified.');

    // 2. Ensure superadmin role exists
    const [rows] = await pool.execute('SELECT id FROM roles WHERE role_name = "superadmin"');
    if (rows.length === 0) {
      await pool.execute('INSERT INTO roles (role_name, description) VALUES (?, ?)', ['superadmin', 'System Super Administrator']);
      console.log('Role "superadmin" added to roles table.');
    } else {
      console.log('Role "superadmin" already exists.');
    }

    // Since users already have role_id and is_super_admin, we don't need to change users table schema.

    console.log('Database updates completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

migrate();
