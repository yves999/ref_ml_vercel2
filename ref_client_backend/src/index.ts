import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import mysql from 'mysql2';

dotenv.config();

const app: Express = express();
const PORT: string | undefined = process.env.BACKEND_PORT;

// Database configuration
const database = mysql.createConnection({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_DEV_NAME,
  port: +process.env.DATABASE_PORT!,
})

// Database connection
database.connect(error => {
  if (error) { console.log(`[database]: connection error: ${error}`); }
  else {console.log('[database]: connection succeeded')}
})


app.listen(PORT, () => {
  console.log(`[server]: ref_client_backend is running on port ${PORT}`
  );
});