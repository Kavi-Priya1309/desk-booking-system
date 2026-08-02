const express = require('express');
const { Desk, Booking } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all desks with availability status
router.get('/', auth, async (req, res) => {
  try {
    const { date = new Date().toISOString().split('T')[0] } = req.query;
    
    const desks = await Desk.findAll();
    const bookings = await Booking.findAll({
      where: { booking_date: date, status: 'active' }
    });

    const desksWithAvailability = desks.map(desk => {
      const isBooked = bookings.some(booking => booking.desk_id === desk.id);
      return {
        ...desk.toJSON(),
        isAvailable: !isBooked,
        bookedBy: isBooked ? bookings.find(b => b.desk_id === desk.id).employee_id : null
      };
    });

    res.json(desksWithAvailability);
  } catch (error) {
    console.error('Error fetching desks:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// CRUD operations for desks (admin only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const desk = await Desk.create(req.body);
    res.status(201).json(desk);
  } catch (error) {
    console.error('Error creating desk:', error);
    res.status(400).json({ message: 'Error creating desk' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const desk = await Desk.findByPk(req.params.id);
    if (!desk) return res.status(404).json({ message: 'Desk not found' });
    
    await desk.update(req.body);
    res.json(desk);
  } catch (error) {
    console.error('Error updating desk:', error);
    res.status(400).json({ message: 'Error updating desk' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const desk = await Desk.findByPk(req.params.id);
    if (!desk) return res.status(404).json({ message: 'Desk not found' });
    
    await desk.destroy();
    res.json({ message: 'Desk deleted successfully' });
  } catch (error) {
    console.error('Error deleting desk:', error);
    res.status(400).json({ message: 'Error deleting desk' });
  }
});

module.exports = router;