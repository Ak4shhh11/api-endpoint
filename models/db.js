const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // atau sesuai XAMPP kamu
    database: 'serverkuliah' // ganti dengan database kamu
});

db.connect((err) => {
    if (err) {
        console.error('Database error:', err);
        return;
    }
    console.log("Database connected");
});

module.exports = db;
