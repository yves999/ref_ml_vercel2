import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;

    console.info(`[get]: allFieldsOfPartenaire ${societeId}`);

    
  let query = `
    SELECT presentationDuClient
    FROM Indicateurs
    WHERE id = ${societeId};
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
    }

    response.send({
      message: `all fields of partenaire ${societeId}`,
      data: result[0],
      
    })

  })

});


export { router as partenairesRoutes };