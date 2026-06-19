const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'project_portal',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the connection pool immediately
pool.getConnection()
  .then(connection => {
    console.log('Database connection pool initialized and verified successfully.');
    connection.release();
  })
  .catch(err => {
    console.error('Database connection failed. Please ensure MySQL is running with correct credentials.');
    console.error('Error Details:', err.message);
  });

module.exports = pool;
