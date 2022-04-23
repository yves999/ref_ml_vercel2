import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/contactsOfSociete/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: contactsOfSociete ${societeId}`);

  let query = `
    SELECT *
    FROM Contacts
    WHERE indicateurId = ${societeId}
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting contacts of societe ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting contacts of societe ${societeId}: no data retrieved`);
    }
    response.send({
      message: `contacts of societe ${societeId}`,
      data: result,
    })
  })
});

router.delete('/:contactId', (request: Request, response: Response) => {

  let contactId: string = request.params.contactId;

  console.info(`[delete]: contact ${contactId}`);

  let query = `
    DELETE
    FROM Contacts
    WHERE id = ${contactId}
  `;

  database.query(query, (error: QueryError, _: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on deleting ${contactId} error: ${error}`);
    }
    response.send({
      message: `contact ${contactId} deleted`,
    })
  })
});

export { router as contactsRoutes };
