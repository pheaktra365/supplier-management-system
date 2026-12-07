const mysql = require("mysql2/promise");
const config = require("./config");

const pool = mysql.createPool({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log("Connected to MySQL 8.0 database successfully!");
    connection.release();
  } catch (error) {
    console.error("Failed to connect to MySQL database:", error.message);
  }
};

module.exports = { pool, testConnection };