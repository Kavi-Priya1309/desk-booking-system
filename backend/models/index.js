const sequelize = require('../config/database');
const Employee = require('./Employee');
const Desk = require('./Desk');
const Booking = require('./Booking');

// Define associations
Employee.hasMany(Booking, { foreignKey: 'employee_id' });
Booking.belongsTo(Employee, { foreignKey: 'employee_id' });

Desk.hasMany(Booking, { foreignKey: 'desk_id' });
Booking.belongsTo(Desk, { foreignKey: 'desk_id' });

// Sync database
const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected...');
    
    // Sync all models
    await sequelize.sync({ force: false });
    console.log('Database synced successfully');
  } catch (error) {
    console.error('Database sync error:', error);
  }
};

module.exports = {
  sequelize,
  Employee,
  Desk,
  Booking,
  syncDatabase
};