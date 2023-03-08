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



//getMotPasse

router.get('/utilisateurMotPasse/:id', (req, res) => {
   
  let identifiantCible = req.params.id;

  console.info(`[get]: getMotPasse `);

  let qr = `select nom,prenom,identifiant,motDePasse,email from utilisateurs where identifiant = '${identifiantCible}' `;

  console.log( 'qr: ',qr)

  database.query(qr, (err, result) => {

      if (err) { console.log(err); }
       
      console.log('data: ', result);

      res.send(
          {
              message: 'getMotPasse',
              data: result
          }
      )

  });
});











export { router as identifiantsRoutes };
