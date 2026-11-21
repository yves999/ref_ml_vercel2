import dotenv from 'dotenv';
import { Connection } from 'mysql2';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

let database: Connection;

if (isProduction) {
  const { tidb } = require('./tidbConnection');
  database = tidb;

  console.log('[DATABASE] Using TiDB Cloud');
} else {
  const { database: localDatabase } = require('./databaseConnection');
  database = localDatabase;

  console.log('[DATABASE] Using local MySQL');
}

export { database };
































// import dotenv from 'dotenv';
// import { database } from './databaseConnection';
// import { tidb } from './tidbConnection';

// dotenv.config();

// const isProduction = process.env.NODE_ENV === 'production';

// export const db = isProduction ? tidb : database;

// console.log(
//   `[DATABASE] Environment: ${isProduction ? 'TiDB Cloud' : 'MySQL local'}`
// );