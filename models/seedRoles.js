const pool = require('../db');

const seedRoles = async () => {
  try {
    const roles = ['System Administrator', 'Normal User', 'Store Owner'];

    for (const role of roles) {
      await pool.query('INSERT INTO roles (name) VALUES ($1) ON CONFLICT DO NOTHING', [role]);
    }

    console.log('✅ Roles seeded');
  } catch (err) {
    console.error('❌ Error seeding roles:', err);
  } finally {
    pool.end();
  }
};

seedRoles();
