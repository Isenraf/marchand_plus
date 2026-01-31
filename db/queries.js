const pool = require("./pool");

async function getAll(table_name) {
  const { rows } = await pool.query(`SELECT * FROM ${table_name}`);
  return rows;
}

// async function insertUsername(username) {
//   await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
// }

module.exports = {
  getAll,
  // insertUsername
};
