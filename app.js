const express = require('express');
const sequelize = require('./config/database');

const User = require('./models/user');
const Bus = require('./models/bus');
const Booking = require('./models/booking');
const Payment = require('./models/payment');

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');

const app = express();

app.use(express.json());

app.use('/users', userRoutes);
app.use('/buses', busRoutes);

sequelize.sync({ force: false })
    .then(() => {
        console.log('Database connected and tables created');

        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });
    })
    .catch((error) => {
        console.log('Database connection failed:', error);
    });