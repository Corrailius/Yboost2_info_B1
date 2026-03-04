import mysql from 'mysql2/promise';

// Basic User type to describe records from the database
export type User = {
  id: number;
  username: string;
  email: string;
  password: string;
  created_at?: Date;
  updated_at?: Date;
};

// Create a MySQL connection pool. Adjust credentials/port as needed.
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'myapp',
  port: 1872,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Initialize database schema if it doesn't exist
async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      username VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

// Fire and forget initialization (logs any error to console)
void init().catch((err) => {
  console.error('Database initialization error:', err);
});

// Provide a minimal Prisma-like interface used by users.service.ts
const db = {
  user: {
    async findUnique(params: { where: { email?: string; id?: number } }): Promise<User | null> {
      if (params?.where?.email) {
        const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [params.where.email]);
        return rows?.[0] ?? null;
      }
      if (typeof params?.where?.id === 'number') {
        const [rows]: any = await pool.query('SELECT * FROM users WHERE id = ? LIMIT 1', [params.where.id]);
        return rows?.[0] ?? null;
      }
      return null;
    },
    async create(params: { data: { username: string; email: string; password: string } }): Promise<User> {
      const { username, email, password } = params.data;
      const [result]: any = await pool.execute(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [username, email, password]
      );
      const insertedId = result.insertId as number;
      const [rows]: any = await pool.query('SELECT * FROM users WHERE id = ?', [insertedId]);
      return rows?.[0];
    },
  },
};

export default db;
