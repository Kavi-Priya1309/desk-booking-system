const express = require('express');
const jwt = require('jsonwebtoken');
const { Employee } = require('../models');

const router = express.Router();

// Static admin credentials
const ADMIN_CREDENTIALS = {
  email: 'admin@gmail.com',
  password: 'Admin@123'
};

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check for admin login
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const token = jwt.sign(
        { id: 0, email: email, role: 'admin' },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '24h' }
      );
      return res.json({
        token,
        user: { id: 0, email: email, name: 'Admin', role: 'admin' }
      });
    }

    // Check for employee login
    const employee = await Employee.findOne({ where: { email } });
    if (!employee) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isValidPassword = await employee.validatePassword(password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: employee.id, email: employee.email, role: employee.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: employee.id,
        email: employee.email,
        name: employee.name,
        role: employee.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;