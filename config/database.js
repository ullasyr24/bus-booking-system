const mysql = require('mysql2');

const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: 'dolphin@321',
    database: 'bus_booking',
    port:'3307',
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err.message);
    } else {
        console.log('MySQL connected successfully');
    }
});

module.exports = db;