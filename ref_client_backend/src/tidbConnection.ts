import dotenv from 'dotenv';
import mysql = require('mysql2');
import fs from 'fs';
import path from 'path';

dotenv.config();

const caPath = path.resolve(__dirname, '../certs/tidb-ca.pem');

console.log('[TiDB] Certificate path:', caPath);

const tidbConnection = mysql.createConnection({
  host: process.env.TIDB_HOST,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,
  port: Number(process.env.TIDB_PORT || 4000),

  ssl: {
    ca: fs.readFileSync(caPath, 'utf8'),
    rejectUnauthorized: true
  },

  connectTimeout: 40000
});

tidbConnection.connect(error => {
  if (error) {
    console.error('[TiDB] Connection FAILED:', error.message);
    console.error('[TiDB] Error code:', error.code);
  } else {
    console.log('[TiDB] Connection SUCCESSFUL');
  }
});

export { tidbConnection as tidb };






























// import dotenv from 'dotenv';

// import mysql = require('mysql2');

// import fs from 'fs';
// import path from 'path';

// dotenv.config();

// const tidbConnection = mysql.createConnection({
//   host: process.env.TIDB_HOST,
//   user: process.env.TIDB_USER,
//   password: process.env.TIDB_PASSWORD,
//   database: process.env.TIDB_DATABASE,
//   port: Number(process.env.TIDB_PORT || 4000),
//     ssl: {
//         ca: fs.readFileSync(
//             path.resolve(__dirname, '../certs/tidb-ca.pem'),
//             'utf8'
//         ),
//         rejectUnauthorized: true
//     },

//   connectTimeout: 40000
// });

// tidbConnection.connect(error => {
//   if (error) {
//     console.error(`[TiDB]: connection error: ${error.message}`);
//   } else {
//     console.log('[TiDB]: connection succeeded');
//   }
// });

// export { tidbConnection as tidb };
