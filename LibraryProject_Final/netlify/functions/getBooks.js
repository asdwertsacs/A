const { Client } = require('pg');
exports.handler = async function () {
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    const res = await client.query('SELECT id, title, author FROM books');
    return { statusCode: 200, body: JSON.stringify(res.rows) };
  } catch (error) {
    console.error('Error:', error);
    return { statusCode: 500, body: 'Server Error' };
  } finally {
    await client.end();
  }
};