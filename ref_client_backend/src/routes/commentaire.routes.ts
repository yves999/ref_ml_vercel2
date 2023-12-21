

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


router.post('/createCommentaire', (req, res) => {

    console.info(`[post]: create data commentaire `);
  
    // console.log(req.body, 'createdata');

      let identifiant = req.body['selectedIdentifiant'];

      let nomIdentifiant = req.body['selectedNom'];

      let prenomIdentifiant = req.body['selectedPrenom'];

      let email = req.body['selectedEmail'];

      let commentaire = req.body['selectedComment'];

      let famille = req.body['selectedFamille'];

      let societe = req.body['selectedSociete'];


      console.log( 'identifiant: ',identifiant)

      console.log( 'nomIdentifiant: ',nomIdentifiant)

      console.log( 'prenomIdentifiant: ',prenomIdentifiant)

      console.log( 'commentaire: ',commentaire)

      console.log( 'famille: ',famille)

      console.log( 'societe: ',societe)


  

    let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,famille,societe)
           values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
           '${commentaire}', '${famille}', '${societe}')`;

    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        // //console.log('Result:', result)

        console.log('data: ', result);

        res.send({
            message: 'data indicateur created',
            data: result
        });
    });

});

//get Email

router.get('/getEmail', (req: Request , res: Response) => {

    console.info(`[get]: get Email `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select email from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


  //get Nom

router.get('/getNom', (req: Request , res: Response) => {

    console.info(`[get]: get Nom `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select nom from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });

  
  //get Prenom

router.get('/getPrenom', (req: Request , res: Response) => {

    console.info(`[get]: get Prenom `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select prenom from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    console.log( 'qr: ',qr);
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });






export { router as commentaireRoutes };


