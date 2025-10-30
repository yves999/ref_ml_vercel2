
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });




//getUtilisateur

router.get('/getPage', (req, res) => {
  
    console.info(`[get]: getPage`);
      
    let qr = `SELECT page, COUNT(*) AS total FROM historiquepage GROUP BY page`;
  
     console.log( 'qr: ',qr)
  
    database.query(qr, (err, result) => {
  
        if (err) { console.log(err); }
        
        console.log('data: ', result);
  
        res.send(
            {
                message: 'get Statut',
                data: result
            }
        )
  
    });
  });





export { router as histogramme3Routes };
