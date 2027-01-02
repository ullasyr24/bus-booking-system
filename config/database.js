const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('bus_booking', 'root', 'dolphin@321', {
    host: '127.0.0.1',
    port: 3307,
    dialect: 'mysql',
    dialectOptions: {
        allowPublicKeyRetrieval: true
    }
});

module.exports = sequelize;