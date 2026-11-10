
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });




// getAffichage

router.get('/getAffichage', (request: Request, response: Response) => {

      console.info(`[get]: getAffichage`);  

      let query = `SELECT log FROM journallog`

      console.log( 'query: ',query )
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of recherche  error: ${error}`);
        }
        if (result.length === 0) {
          console.warn(`[database]: on getting all fields of recherche : no data retrieved`);
        }
  
        response.send({
          message: `all fields of journallog `,
          data: result,
        })
        // console.log(`data: `, result);
  
      });
  
  })


  router.get('/getEffacer', (request: Request, response: Response) => {

      console.info(`[get]: getEffacer`);  

      let query = `DELETE FROM journallog`

      console.log( 'query: ',query )
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of recherche  error: ${error}`);
        }
        if (result.length === 0) {
          console.warn(`[database]: on getting all fields of recherche : no data retrieved`);
        }
  
        response.send({
          message: `all fields of journallog `,
          data: result,
        })
        // console.log(`data: `, result);
  
      });
  
  })






export { router as journallogRoutes };


