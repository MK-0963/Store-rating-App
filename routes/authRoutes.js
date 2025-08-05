const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcrypt');

// ✅ Register Route
router.post('/register', async (req, res) => {
  const { name, email, password, address, role_id } = req.body;

  console.log('➡️ Register Request:', req.body);

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password, address, role_id) VALUES ($1, $2, $3, $4, $5)',
      [name, email, hashedPassword, address, role_id]
    );
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('❌ Register Error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// ✅ Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
  
    console.log('➡️ Login Request:', req.body);
  
    try {
      // 1. Check if user exists
      const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  
      if (userResult.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
  
      const user = userResult.rows[0];
  
      // 2. Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
  
      // 3. Send response (without password)
      const { password: _, ...userWithoutPassword } = user;
      res.status(200).json({ message: 'Login successful', user: userWithoutPassword });
    } catch (err) {
      console.error('❌ Login Error:', err);
      res.status(500).json({ error: 'Login failed' });
    }
  });
  

module.exports = router;
