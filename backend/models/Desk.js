const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Desk = sequelize.define('Desk', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  desk_number: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT
  },
  location: {
    type: DataTypes.STRING
  }
});

module.exports = Desk;