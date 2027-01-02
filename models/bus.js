const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bus = sequelize.define('Bus', {
    busNumber: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    totalSeats: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    availableSeats: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    timestamps: false
});

module.exports = Bus;