import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/utilisateurExists', (request: Request, response: Response) => {

  // TODO: Add type
  let identifiant = request.query['identifiant'];
  let motDePasse = request.query['motDePasse'];

  console.info(`[get]: identifiant ${identifiant}`);

  let query = `
    SELECT COUNT(*) AS utilisateursCount
    FROM
      Utilisateurs WHERE Utilisateurs.identifiant = '${identifiant}'
        AND
      Utilisateurs.motDePasse = '${motDePasse}'
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting identifiant  ${identifiant} error: ${error}`);
    }

    let utilisateurExists = result[0]['utilisateursCount'] === 1;

    response.send({
      message: `contact-partenaire ${result} created`,
      data: utilisateurExists
    })
  });
});





export { router as identifiantsRoutes };
