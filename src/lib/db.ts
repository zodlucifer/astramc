import mysql from 'mysql2/promise';

// Get DB credentials from environment
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  database: process.env.DB_NAME || 'minecraft',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
};

let pool: mysql.Pool | null = null;

/**
 * Get or create MySQL connection pool
 */
function getPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      ...dbConfig,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return pool;
}

/**
 * Query the database
 */
export async function query<T = any>(
  sql: string,
  values: any[] = [],
): Promise<T[]> {
  try {
    const pool = getPool();
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query(sql, values);
      return rows as T[];
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

/**
 * Auto-detect available tables in the database
 */
export async function detectTables(): Promise<string[]> {
  try {
    const result = await query<{ TABLE_NAME: string }>(
      `SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = ?`,
      [dbConfig.database],
    );
    return result.map(r => r.TABLE_NAME);
  } catch (error) {
    console.error('Error detecting tables:', error);
    return [];
  }
}

/**
 * Get table structure/columns
 */
export async function getTableColumns(tableName: string): Promise<string[]> {
  try {
    const result = await query<{ COLUMN_NAME: string }>(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?`,
      [dbConfig.database, tableName],
    );
    return result.map(r => r.COLUMN_NAME);
  } catch (error) {
    console.error('Error getting table columns:', error);
    return [];
  }
}
