const { Client } = require('pg');
exports.handler = async function (event) {
  const { logId } = JSON.parse(event.body);
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    await client.query('UPDATE borrow_logs SET returned = true, returned_at = NOW() WHERE id = $1', [logId]);
    return { statusCode: 200, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error('Error returning book:', error);
    return { statusCode: 500, body: 'Server Error' };
  } finally {
    await client.end();
  }
};