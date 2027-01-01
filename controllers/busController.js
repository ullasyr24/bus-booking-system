const db = require('../config/database');

// POST - Add a new bus
exports.addBus = (req, res) => {

    const { busNumber, totalSeats, availableSeats } = req.body;

    const sql = `
        INSERT INTO buses (busNumber, totalSeats, availableSeats)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [busNumber, totalSeats, availableSeats], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: 'Bus added successfully',
            busId: result.insertId
        });
    });
};


// GET - Retrieve buses based on available seats
exports.getAvailableBuses = (req, res) => {

    const seats = Number(req.params.seats);

    const sql = `
        SELECT * FROM buses
        WHERE availableSeats > ?
    `;

    db.query(sql, [seats], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(result);
    });
};