const { Pool } = require("pg");
const env = require("./env");

const pool = new Pool({
  connectionString: env.databaseUrl,

  ssl: env.dbSsl
    ? { rejectUnauthorized: false }
    : false,

  max: 10
});

pool.on("error", (error) => {
  console.error(
    "PostgreSQL pool error:",
    error.message
  );
});

async function query(text, params = []) {
  return pool.query(text, params);
}

async function testConnection() {
  const result = await pool.query(
    "SELECT NOW() AS now"
  );

  return result.rows[0];
}

async function closePool() {
  await pool.end();
}

module.exports = {
  pool,
  query,
  testConnection,
  closePool
};