const express = require('express');
const cors = require('cors');
const authRoutes = require('../routes/auth');
const employeeRoutes = require('../routes/employees');
const deskRoutes = require('../routes/desks');
const bookingRoutes = require('../routes/bookings');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/desks', deskRoutes);
app.use('/api/bookings', bookingRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' });
});

module.exports = app;