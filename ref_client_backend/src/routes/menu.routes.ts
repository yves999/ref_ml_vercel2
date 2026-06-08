
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// getStatut

router.get('/statut/:identifiantCible', (req, res) => {
  
        console.info(`[get]: Statut `);

        let identifiantCible = req.params.identifiantCible;

        let qr = `select statut from utilisateurs where identifiant = '${identifiantCible}' `;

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
        
}); // getStatut


//getNomPrenom

router.get('/getNomPrenom/:identifiantCible', (req, res) => {
  
    console.info(`[get]: NomPrenom `);
  
    let identifiantCible = req.params.identifiantCible;
  
    let qr = `select nom,prenom from utilisateurs where identifiant = '${identifiantCible}' `;
  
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





export { router as menuRoutes };
