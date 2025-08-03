const { Client } = require('pg');
exports.handler = async function (event) {
  const { title, author } = JSON.parse(event.body);
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    await client.query('INSERT INTO books (title, author) VALUES ($1, $2)', [title, author]);
    return { statusCode: 200, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error('Error:', error);
    return { statusCode: 500, body: 'Server Error' };
  } finally {
    await client.end();
  }
};