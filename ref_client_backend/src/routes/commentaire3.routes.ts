import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

// getInformationCommentaire

// return this.http.get(`${this.baseURL}/backend/commentaire3/getInformationCommentaire/${indCible}`);

router.get('/getInformationCommentaire/:indCible', (request: Request, response: Response) => {

      console.info(`[get]: getRecherche`);

      let indCible = request.params.indCible;
  
    //   let query = ` SELECT * FROM commentaire WHERE id = '${indCible}'`; 
    
    let query = ` SELECT  id,nomIdentifiant,prenomIdentifiant,famille,societe,
                          dateIdentifiant,commentaire,nomPieceJointe,reponse,dateIdentifiant2,mailIdentifiant,
                          nomIdentifiant2,prenomIdentifiant2
                           FROM commentaire WHERE id = '${indCible}'`; 
      
      console.log( 'query: ',query);
  
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
          if (error) {
          console.error(`[database]: on getting all fields of indicateurs : ${error}`);
          }
          if (result.length == 0) {
          console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
          }
  
  
         console.log('data: ', result)
  
          response.send({
              message: `all fields of indicateurs ${result} created`,
              data: result
          })
  
      })
  
  });


// getInformationCommentaire2

  router.get('/getInformationCommentaire2/:indCible', (request: Request, response: Response) => {

    console.info(`[get]: getInformationCommentaire2`);

    let indCible = request.params.indCible;

    let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM commentaire WHERE id = ${indCible}`; 
    
    console.log( 'query: ',query);


    database.query(query, (error: QueryError, result: RowDataPacket) => {
        // if (error) {
        // console.error(`[database]: on getting all fields of indicateurs : ${error}`);
        // }
        // if (result.length == 0) {
        // console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
        // }

        if (error) {
            console.error('Erreur lors de la requête :', error);
            // return request.status(500).json({ error: 'Erreur interne du serveur' });
        }

          // Vérifier si le fichier existe
    //   if (result.length === 0) {
    //       return request.status(404).json({ error: 'Fichier non trouvé' });
    //   }  

      console.log( "result: ", result[0]);

            // Définir les en-têtes de la réponse pour le téléchargement
            response.setHeader('Content-disposition', `attachment; filename="${result[0].nomPieceJointe}"`);
            response.setHeader('Content-type', result[0].typeMimePieceJointe);
        
            // Envoyer le contenu du blob directement dans la réponse
            response.send(result[0].pieceJointe);
 

    //    console.log('data: ', result)

        // response.send({
        //     message: `all fields of indicateurs ${result} created`,
        //     data: result
        // })

    })

});




  
  
 //getInformationCommentaireIdentifiant2

router.get('/getInformationCommentaireIdentifiant2', (req: Request , res: Response) => {

    console.info(`[get]: getInformationCommentaireIdentifiant2 `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select * from utilisateurs where identifiant = '${identifiantEdit}'`;
    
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


  
// modifCommentaire

router.put('/modifCommentaire/:id', (request: Request, response: Response) => {

    console.info(`[put]: modifCommentaire`);  
 
    let id = request.params.id;
 
    console.log ( 'id: ' , id)
   
    let reponse = request.body['selectedReponse'];
   
    console.log ( 'reponse: ' , reponse)

    let nomIdentifiant2 = request.body['selectedNomReponse'];

    let prenomIdentifiant2 = request.body['selectedPrenomReponse'];
 
  
    let qr = `UPDATE commentaire SET dateIdentifiant2 = CURDATE(), reponse = '${reponse}',
              nomIdentifiant2 = '${nomIdentifiant2}',prenomIdentifiant2 = '${prenomIdentifiant2}'
     WHERE id = '${id}'`;
  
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


  



export { router as commentaire3Routes };


