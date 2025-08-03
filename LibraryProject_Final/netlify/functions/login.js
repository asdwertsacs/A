const { Client } = require('pg');
exports.handler = async function (event) {
  const { username, password } = JSON.parse(event.body);
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    const res = await client.query('SELECT username, role FROM users WHERE username = $1 AND password = $2', [username, password]);
    if (res.rowCount === 0) {
      return { statusCode: 401, body: JSON.stringify({ success: false, message: 'Invalid credentials' }) };
    } else {
      return { statusCode: 200, body: JSON.stringify({ success: true, user: res.rows[0] }) };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { statusCode: 500, body: 'Server Error' };
  } finally {
    await client.end();
  }
};