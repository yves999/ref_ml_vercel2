
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// checkUtilisateurExistance

router.get('/utilisateurExists', (request: Request, response: Response) => {

  // TODO: Add type
  let identifiant = request.query['identifiant'];
  let motDePasse = request.query['motDePasse'];

  console.info(`[get]: identifiant ${identifiant}`);

  let query = `
    SELECT COUNT(*) AS utilisateursCount
    FROM
      Utilisateurs WHERE Utilisateurs.identifiant = '${identifiant}' `;

  // console.log( 'query: ',query )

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


// remplissageHistorique 

router.post('/remplissageHistorique',(request, res) => { 

  console.info(`[post]: remplissageHistorique `);

  let ident = request.body['identifiant'];
  // console.log ('ident: ' + ident)


  let nomUtilisateur = request.body['nomUtilisateur'];
  // console.log ('nomUtilisateur: ' + nomUtilisateur);

  let prenomUtilisateur = request.body['prenomUtilisateur'];
  // console.log ('prenomUtilisateur: ' + prenomUtilisateur);

  // console.log ('request.body:' + request.body)

  
  let query = `
    INSERT INTO historique
      (
        nomUtilisateur,
        prenomUtilisateur,
        identifiant,
        dateUtilisateur,
        tempsUtilisateur
      )
    VALUES
        (
          '${request.body['nomUtilisateur']}',
          '${request.body['prenomUtilisateur']}',
          '${request.body['identifiant']}',
           CURDATE(),
           CURTIME()
        );
   `
  //  console.log( 'query: ',query);

    database.query(query, (err, result) => {

        console.log('data: ', result);

      if (err) {
          console.log(err, 'dberr');
      }

      res.send({
          message: 'data historique',
          data: result
      });
    });
 
 });


 
//getNomUtilisateur

router.get('/getNomUtilisateur', (req: Request , res: Response) => {

  console.info(`[get]: getNomUtilisateur `);

  let identifiant =  req.query.identifiant;

  console.log( 'identifiant: ',identifiant)

  let qr = `select nom from utilisateurs where identifiant = '${identifiant}' `
  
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

}); //getNomUtilisateur


//getPrenomUtilisateur

router.get('/getPrenomUtilisateur', (req: Request , res: Response) => {

  console.info(`[get]: getPrenomUtilisateur `);

  let identifiant =  req.query.identifiant;

  console.log( 'identifiant: ',identifiant)

  let qr = `select prenom from utilisateurs where identifiant = '${identifiant}' `
  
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

}); //getPrenomUtilisateur



export { router as loginRoutes };
