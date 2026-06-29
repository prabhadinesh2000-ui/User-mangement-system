import mysql from 'mysql2/promise';

export const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Vdp@123456',
  database: 'gro_db',
  waitForConnections: true,
  connectionLimit: 1000,
});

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