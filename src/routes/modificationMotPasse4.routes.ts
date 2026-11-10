

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });



router.get('/getRechercheMotDePasse', (request: Request, response: Response) => {

    console.info(`[get]: getRechercheMotDePasse`);   
    
    let identifiant = request.query.identifiant; 


    let qr = `select motDePasse from utilisateurs where identifiant = '${identifiant}' `;

     console.log(`qr: `, qr);


    database.query(qr, (error: QueryError, result: RowDataPacket) => {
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

          console.log(`data: `, result);
  
      });


});    


// router.put('/modifMotDePasse', (request: Request, response: Response) => {


//     console.info(`[put]: modifMotDePasse`);  

    
//     let identifiant = request.query.identifiant; 
 
//     let nouveauMotPasse = request.query.nouveauMotPasse;

//     console.log('identifiant: ',identifiant);

//     console.log(`nouveauMotPasse: `, nouveauMotPasse);


//     let qr = `UPDATE utilisateurs SET motDePasse = '${nouveauMotPasse}'      
//     WHERE identifiant = '${identifiant}'`;


//     console.log ( 'qr: ' , qr)

//     database.query(qr, (err, result) => {
 
//          if (err) { console.log(err); }
 
//          response.send({
//              message: 'naturedelarencontre updated',
//              data: result,
//          });

//         console.log(`data: `, result);

//     });



// });



// modifMotDePasse

router.put('/modifMotDePasse/:identifiant', (request: Request, response: Response) => {

    console.info(`[put]: modifMotDePasse`);  
 
    let identifiant = request.params.identifiant;
 
    console.log ( 'identifiant: ' , identifiant)
   
   let nouveauMotPasse = request.body['selectedNouveauMotPasse'];
   
   console.log ( 'nouveauMotPasse: ' , nouveauMotPasse)
 
  
    let qr = `UPDATE utilisateurs SET motDePasse = '${nouveauMotPasse}'      
     WHERE identifiant = '${identifiant}'`;
  
    console.log ( 'qr: ' , qr)
 
   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          response.send({
              message: 'modifMotDePasse updated',
              data: result
          });
          console.log(`data: `, result);
 
    });

});

export { router as modificationMotPasse4Routes };


