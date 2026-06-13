const pool = require('./src/database/connection');

async function run() {
  try {
    const tables = ['restaurants', 'users', 'roles', 'restaurant_subscriptions', 'subscriptions'];
    for (const t of tables) {
      const [rows] = await pool.execute(`SHOW TABLES LIKE '${t}'`);
      if (rows.length > 0) {
        const [cols] = await pool.execute(`DESCRIBE ${t}`);
        console.log(`\n--- ${t} ---`);
        console.table(cols.map(c => ({ Field: c.Field, Type: c.Type })));
      } else {
        console.log(`\n--- ${t} (MISSING) ---`);
      }
    }
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
}
run();
