const { Client } = require('pg');
exports.handler = async function () {
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    const res = await client.query(`
      SELECT logs.id, u.username AS user, b.title AS bookTitle, 
             logs.borrowed_at AS "borrowedAt", logs.due_date AS "dueDate", 
             logs.returned, logs.returned_at AS "returnedAt"
      FROM borrow_logs logs
      JOIN users u ON logs.user_id = u.id
      JOIN books b ON logs.book_id = b.id
      ORDER BY logs.borrowed_at DESC
    `);
    return { statusCode: 200, body: JSON.stringify(res.rows) };
  } catch (error) {
    console.error('Error:', error);
    return { statusCode: 500, body: 'Server Error' };
  } finally {
    await client.end();
  }
};