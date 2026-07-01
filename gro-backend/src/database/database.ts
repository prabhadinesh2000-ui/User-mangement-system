import 'dotenv/config';
import mysql from 'mysql2/promise';

export const db = mysql.createPool({
  host: process.env.DB_HOST, 
  user: process.env.DB_USERNAME ,
  password: process.env.DB_PASSWORD ,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
});
console.log(process.env.DB_HOST);

// DB_HOST=localhost
// DB_PORT=3306
// DB_USERNAME=root

export async function testConnection() {
  try {
    const connection = await db.getConnection();
    console.log('✅ MySQL Connected Successfully');
    connection.release();
  } catch (error) {
    console.error('❌ Connection Failed');
    console.error(error);
  }
}