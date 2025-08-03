const { Client } = require('pg');
exports.handler = async function (event) {
  const { username, bookId } = JSON.parse(event.body);
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    const userRes = await client.query('SELECT id FROM users WHERE username = $1', [username]);
    if (userRes.rowCount === 0) return { statusCode: 400, body: 'User not found' };

    const now = new Date();
    const dueDate = new Date(now);
    dueDate.setDate(dueDate.getDate() + 7);

    await client.query('INSERT INTO borrow_logs (user_id, book_id, borrowed_at, due_date) VALUES ($1, $2, $3, $4)', 
      [userRes.rows[0].id, bookId, now, dueDate]);

    return { statusCode: 200, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error('Error borrowing book:', error);
    return { statusCode: 500, body: 'Server Error' };
  } finally {
    await client.end();
  }
};