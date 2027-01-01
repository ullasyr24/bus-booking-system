const db = require('../config/database');

// POST - Add a new user
exports.addUser = (req, res) => {

    const { name, email } = req.body;

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

    db.query(sql, [name, email], (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: 'User added successfully',
            userId: result.insertId
        });
    });
};


// GET - Retrieve all users
exports.getUsers = (req, res) => {

    const sql = 'SELECT * FROM users';

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(result);
    });
};