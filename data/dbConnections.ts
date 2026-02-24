import mysql from 'mysql2/promise';
import dotenv from 'dotenv';


dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
});

export const queryDatabase = async ( query: string,  params: any[] = []  ): Promise<{ payed: string; status: string }[]> => {
    const [rows] = await pool.execute(query, params);
    if (Array.isArray(rows)) {
      return rows.map((row: any) => ({
        payed: row.payed?.toString(),
        status: row.status?.toString()
      }));
    }
    return [];
  };

export const closeConnection = async () => {
    await pool.end();
    console.log('Połączenie z baza danych zakończone')
}