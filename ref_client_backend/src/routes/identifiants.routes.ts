import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });




//  compteur Utilisateur


router.get('/', (request: Request, response: Response) => {


  let identifiant = request.query['identifiant'];
  let motDePasse = request.query['motDePasse'];

  let query = `SELECT COUNT(*) AS Compteur FROM  Utilisateur  WHERE Utilisateur.Identifiant = '${identifiant}'  AND Utilisateur.Motdepasse = '${motDePasse}'`

   console.log ('query: ', query);

    database.query(query, (error: QueryError, result: RowDataPacket) => {
    
      if (error) {
          console.log('dberr: ', error);
      }
       
      //console.log('compteur Utilisateur');

      //console.log('data: ', result);

      if (result.length > 0) {
             result.send({
              messages: 'Compteur',
              data:  result
          });
      }
  });

});




export { router as identifiantsRoutes };