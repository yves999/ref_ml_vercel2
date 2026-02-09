
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });




// getUtilisateur

router.get('/getUtilisateur', (req, res) => {
  
    console.info(`[get]: getUtilisateur`);
      
    let qr = `SELECT nomUtilisateur, COUNT(*) AS total FROM historique GROUP BY nomUtilisateur`;
  
     console.log( 'qr: ',qr)
  
    database.query(qr, (err, result) => {
  
        if (err) { console.log(err); }
        
        console.log('data: ', result);
  
        res.send(
            {
                message: 'getUtilisateur',
                data: result
            }
        )
  
    });

  }); // getUtilisateur





export { router as histogramme2Routes };
