import dotenv from 'dotenv';
import mysql, { Connection } from 'mysql2';


dotenv.config();

// Database configuration
const databaseConnection: Connection = mysql.createConnection({


  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_DEV_NAME,
  port: +process.env.DATABASE_PORT!,
  connectTimeout:40000
  

  
})

// Database connection
databaseConnection.connect(error => {
  if (error) { console.log(`[database]: connection error: ${error}`); }
  else {console.log('[database]: connection succeeded')}
})

export { databaseConnection as database }
