const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Import routes
const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');

// Use routes
app.use('/users', userRoutes);
app.use('/buses', busRoutes);

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});