

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });



// getRecherche

router.get('/getRecherche', (request: Request, response: Response) => {

    console.info(`[get]: getRecherche`);   
  
  
    // let query = `SELECT typeEngagement,conclu,echeance,documentContractuel 
    //                FROM contratsigneclient ORDER BY typeEngagement,conclu,echeance`

    let query = `SELECT * FROM contratsigneclient ORDER BY id,typeEngagement,conclu,echeance`
   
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


export { router as exportDonneesContratRoutes };
