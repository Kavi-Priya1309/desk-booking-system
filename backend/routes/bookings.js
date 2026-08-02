const express = require('express');
const { Booking, Desk } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { desk_id, booking_date } = req.body;
    const employee_id = req.user.id;

    if (!desk_id || !booking_date) {
      return res.status(400).json({ message: 'Desk ID and booking date are required' });
    }

    // Check if desk is already booked
    const existingBooking = await Booking.findOne({
      where: { desk_id, booking_date, status: 'active' }
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'Desk already booked for this date' });
    }

    const booking = await Booking.create({
      employee_id,
      desk_id,
      booking_date
    });

    const desk = await Desk.findByPk(desk_id);
    res.status(201).json({ ...booking.toJSON(), desk });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(400).json({ message: 'Error creating booking' });
  }
});

// Get user's bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { employee_id: req.user.id },
      include: [{ model: Desk }],
      order: [['booking_date', 'DESC']]
    });
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all bookings (admin only)
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const bookings = await Booking.findAll({
      include: [{ model: Desk }],
      order: [['booking_date', 'DESC']]
    });
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching all bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking
router.put('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (req.user.role !== 'admin' && booking.employee_id !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await booking.update(req.body);
    res.json(booking);
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(400).json({ message: 'Error updating booking' });
  }
});

// Cancel booking
router.delete('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (req.user.role !== 'admin' && booking.employee_id !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await booking.update({ status: 'cancelled' });
    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(400).json({ message: 'Error cancelling booking' });
  }
});

module.exports = router;