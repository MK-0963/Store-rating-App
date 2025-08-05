const pool = require('../db');

const Store = {
  async createStore({ name, email, address, owner_id }) {
    const query = `
      INSERT INTO stores (name, email, address, owner_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [name, email, address, owner_id || null];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getAllStores() {
    const query = `SELECT * FROM stores ORDER BY id ASC;`;
    const result = await pool.query(query);
    return result.rows;
  },

  async getStoreById(id) {
    const query = `SELECT * FROM stores WHERE id = $1;`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  },

  async deleteStore(id) {
    const query = `DELETE FROM stores WHERE id = $1 RETURNING *;`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
};

module.exports = Store;
