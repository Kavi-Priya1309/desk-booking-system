const express = require('express');
const Employee = require('../models/Employee');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all employees (admin only)
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const employees = await Employee.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new employee (registration)
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const employee = await Employee.create({ 
      name, 
      email, 
      password,
      role: 'user' // Default role for new registrations
    });
    
    res.status(201).json({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role
    });
  } catch (error) {
    console.error('Error creating employee:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Email already exists' });
    }
    res.status(400).json({ message: 'Error creating employee' });
  }
});

// Create new employee
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const employee = await Employee.create({ name, email, password });
    res.status(201).json({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role
    });
  } catch (error) {
    res.status(400).json({ message: 'Error creating employee' });
  }
});

module.exports = router;