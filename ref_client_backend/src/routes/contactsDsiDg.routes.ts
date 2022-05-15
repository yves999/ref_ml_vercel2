import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from "mysql2";
import { database } from "../databaseConnection";

let router: Router = express.Router({ mergeParams: true });

router.get('/contactsOfSociete/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;
  
    console.info(`[get]: contacts-dsi-dg of societe ${societeId}`);
  
    let query = `
      SELECT *
      FROM contactsDsiDg
      WHERE indicateurId = ${societeId};
    `;

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting contacts-dsi-dg of societe ${societeId} error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting contacts-dsi-dg of societe ${societeId}: no data retrieved`);
      }
      response.send({
        message: `contacts-dsi-dg of societe ${societeId}`,
        data: result,
      })
    })
});

export { router as contactsDsiDg };
