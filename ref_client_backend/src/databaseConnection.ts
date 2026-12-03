

import dotenv from 'dotenv';
import mysql from 'mysql2';

dotenv.config();

// Database configuration
const database = mysql.createPool({

  host: process.env.TIDB_HOST,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,

  port: Number(process.env.TIDB_PORT || 4000),

  connectTimeout: 40000,

  // Secure connection required by TiDB Cloud
  ssl: {},

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0

});

console.log('[database]: TiDB connection pool initialized');

export { database };


// import dotenv from 'dotenv';
// import mysql, { Connection } from 'mysql2';


// dotenv.config();

// // Database configuration
// const databaseConnection: Connection = mysql.createConnection({


//   host: process.env.DATABASE_HOST,
//   user: process.env.DATABASE_USER,
//   password: process.env.DATABASE_PASSWORD,
//   database: process.env.DATABASE_DEV_NAME,
//   port: +process.env.DATABASE_PORT!,
//   connectTimeout:40000
  

  
// })

// // Database connection
// databaseConnection.connect(error => {
//   if (error) { console.log(`[database]: connection error: ${error}`); }
//   else {console.log('[database]: connection succeeded')}
// })

// export { databaseConnection as database }








// import dotenv from 'dotenv';
// import mysql, { Connection } from 'mysql2';
// import fs from 'fs';
// import path from 'path';

// dotenv.config();

// let databaseConnection: Connection;

// if (process.env.VERCEL === '1') {


//   console.log('[database]: connecting to TiDB Cloud');

//   // CONNEXION VERCEL : TiDB Cloud
//   databaseConnection = mysql.createConnection({
//     host: process.env.TIDB_HOST,
//     user: process.env.TIDB_USER,
//     password: process.env.TIDB_PASSWORD,
//     database: process.env.TIDB_DATABASE,
//     port: Number(process.env.TIDB_PORT || 4000),

//     ssl: {
//       ca: fs.readFileSync(
//         path.resolve(process.cwd(), 'certs/tidb-ca.pem'),
//         'utf8'
//       ),
//       rejectUnauthorized: true
//     },

//     connectTimeout: 40000
//   });

// } else {

//   console.log('[database]: connecting to local MySQL');

//   // CONNEXION LOCALE : MySQL
//   databaseConnection = mysql.createConnection({
//     host: process.env.DATABASE_HOST,
//     user: process.env.DATABASE_USER,
//     password: process.env.DATABASE_PASSWORD,
//     database: process.env.DATABASE_DEV_NAME,
//     port: Number(process.env.DATABASE_PORT || 3306),
//     connectTimeout: 40000
//   });

// }

// // Connexion à la base de données
// databaseConnection.connect(error => {
//   if (error) {
//     console.error(`[database]: connection error: ${error.message}`);
//   } else {
//     console.log(
//       process.env.VERCEL === '1'
//         ? '[TiDB]: connection succeeded'
//         : '[Local MySQL]: connection succeeded'
//     );
//   }
// });

// export { databaseConnection as database };

