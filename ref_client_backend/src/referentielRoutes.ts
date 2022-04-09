import { debug } from 'console';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from './databaseConnection';



let router: Router = express.Router({ mergeParams: true });

router.get('/allContacts', (_: Request, response: Response) => {

  let query = `SELECT * FROM Contacts`;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all contacts error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all contacts warning: no data retrieved`);
    }
    response.send({
      message: 'Get all contacts',
      data: result,
    })
  })
})

export { router as contactRoutes };
