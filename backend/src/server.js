require('dotenv').config();
const app = require('./app');
const { sequelize, syncDatabase } = require('../models');

const PORT = process.env.PORT || 5000;

// Sync database and start server
syncDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Unable to start server:', err);
});