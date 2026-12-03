

import dotenv from 'dotenv';
import { Connection } from 'mysql2';

dotenv.config();

const provider = process.env.DB_PROVIDER || 'mysql';

let database: Connection;

if (provider === 'tidb') {
  const { tidb } = require('./tidbConnection');
  database = tidb;

  console.log('[DATABASE] Using TiDB Cloud');
} else if (provider === 'mysql') {
  const { database: localDatabase } = require('./databaseConnection');
  database = localDatabase;

  console.log('[DATABASE] Using local MySQL');
} else {
  throw new Error(`[DATABASE] Unknown DB_PROVIDER: ${provider}`);
}

export { database };















// import dotenv from 'dotenv';
// import { Connection } from 'mysql2';

// dotenv.config();

// const isProduction = process.env.NODE_ENV === 'production';

// let database: Connection;

// if (isProduction) {
//   const { tidb } = require('./tidbConnection');
//   database = tidb;

//   console.log('[DATABASE] Using TiDB Cloud');
// } else {
//   const { database: localDatabase } = require('./databaseConnection');
//   database = localDatabase;

//   console.log('[DATABASE] Using local MySQL');
// }

// export { database };
























