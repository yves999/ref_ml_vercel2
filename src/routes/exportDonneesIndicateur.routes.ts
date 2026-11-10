

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });



// getRecherche

router.get('/getRecherche', (request: Request, response: Response) => {

    console.info(`[get]: getRecherche`);   

    let query = `SELECT id,famille,familleArchive, societe,  
                   presentationDuClient, interetASuivreLeClient, contraintesDuClient,
                   contactsPrivilegies, principaleAction,alertes,nomPieceJointe,
                   typeMimePieceJointe 
                   FROM indicateurs ORDER BY id,famille,societe`
   
      console.log( 'query: ',query )
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of recherche  error: ${error}`);
        }
        if (result.length === 0) {
          console.warn(`[database]: on getting all fields of recherche : no data retrieved`);
        }
  
        response.send({
          message: `all fields of recherche `,
          data: result,
        })
        // console.log(`data: `, result);
  
      });
  
  })


export { router as exportDonneesIndicateurRoutes };
