import express, { query, Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

let file3 : any;


const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage() });

// /upload/Data/

router.post('/upload/Data/',  upload.single('file'), (req: Request, res: Response) => {


  console.info(`[post]: uploadDataFile Réception d'un fichier`);          
   
   file3 = null;

   file3 = req.file?.buffer ;   
   
   console.log("file3: ", file3);

   console.log("file_buffer: ", file3);

   

      
});






  //getPartenaireInfomation

  // router.get('/allFieldsOfPartenaire', (req: Request , res: Response) => {

  //   console.info(`[get]: getPartenaireInfomation `);

  //   let societeId =  req.query.societeId;

  //   console.log( 'societeId: ',societeId)
  
  //   let qr = `
  //           SELECT
  //             presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
  //             principaleAction, alertes
  //           FROM Indicateurs
  //           WHERE id = ${societeId};
  //         `;      
    
  //   console.log( 'qr: ',qr)
  
  //       database.query(qr, (err, result) => {
          
  //           if (err) {
  //               console.log(err, 'dberr');
  //           }
                      
  //           console.log( 'data: ',result)         
          
  //            res.send({
  //                   messages: 'compteur',
  //                   data:  result            
  //            });         
  
  //       });  
  // });


  
  //getFamille

router.get('/getFamille/:idcible', (req, res) => {
  
  console.info(`[get]: Famille`);

  let idcible = req.params.idcible;

     let qr = ` SELECT famille FROM Indicateurs WHERE id = ${idcible}`;       

   console.log( 'qr: ',qr)

  database.query(qr, (err, result) => {

      if (err) { console.log(err); }
      
      console.log('data: ', result);

      res.send(
          {
              message: 'getFamille',
              data: result
          }
      )

  });
});


  //getFamille2

  router.get('/getFamille2/:idcible', (request: Request, response: Response) => {
      

    console.info(`[get]: getInformationPartenaire`);
  
    let idcible = request.params.idcible;
  


      let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM indicateurs WHERE id = ${idcible}`; 
    
      console.log( 'query: ',query);

      database.query(query, (error: QueryError, result: RowDataPacket) => {
   

        if (error) {
            console.error('Erreur lors de la requête :', error);
            
        }  

         console.log( "result: ", result[0]);

            // Définir les en-têtes de la réponse pour le téléchargement
         response.setHeader('Content-disposition', `attachment; filename="${result[0].nomPieceJointe}"`);
         response.setHeader('Content-type', result[0].typeMimePieceJointe);
        
            // Envoyer le contenu du blob directement dans la réponse
         response.send(result[0].pieceJointe);

   });

}); 



  //getInformationPartenaire

  router.get('/getInformationPartenaire/:idcible', (request: Request, response: Response) => {
      

    console.info(`[get]: getInformationPartenaire`);
  
    let idcible = request.params.idcible;
  


      let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM indicateurs WHERE id = ${idcible}`; 
    
      console.log( 'query: ',query);

      database.query(query, (error: QueryError, result: RowDataPacket) => {
   

        if (error) {
            console.error('Erreur lors de la requête :', error);
            
        }  

         console.log( "result: ", result[0]);

            // Définir les en-têtes de la réponse pour le téléchargement
         response.setHeader('Content-disposition', `attachment; filename="${result[0].nomPieceJointe}"`);
         response.setHeader('Content-type', result[0].typeMimePieceJointe);
        
            // Envoyer le contenu du blob directement dans la réponse
         response.send(result[0].pieceJointe);

   });

}); 



 
  //getSociete

  router.get('/getSociete/:idcible', (req, res) => {
  
    console.info(`[get]: Societe`);
  
    let idcible = req.params.idcible;
  
       let qr = ` SELECT societe FROM Indicateurs WHERE id = ${idcible}`;       
  
     console.log( 'qr: ',qr)
  
    database.query(qr, (err, result) => {
  
        if (err) { console.log(err); }
        
        console.log('data: ', result);
  
        res.send(
            {
                message: 'getSociete',
                data: result
            }
        )
  
    });
  });



router.get('/allFieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

     let societeId: string = request.params.societeId;

   // let societeId: number = request.params.societeId;

    console.info(`[get]: allFieldsOfPartenaire ${societeId}`);
 
 
      // if  isNaN(societeId) {


          let query = `
            SELECT famille,societe,
              presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
              principaleAction,alertes,nomPieceJointe,typeMimePieceJointe
            FROM Indicateurs
            WHERE id = ${societeId};
          `;        


        //   let query = `
        //   SELECT 
        //     presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
        //     principaleAction, alertes
        //   FROM Indicateurs
        //   WHERE id = ${societeId};
        // `;        
    
      

          console.log( 'query: ',query )

          database.query(query, (error: QueryError, result: RowDataPacket) => {

                if (error) {
                  console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
                }

                if (result.length == 0) {
                  console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
                }

                response.send({
                  message: `all fields of partenaire ${societeId}`,
                  data: result[0],
                })
           })
        // }

     });
      

router.put('/fieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

  let societeId = request.params['societeId'];

  console.info(`[put]: fieldsOfPartenaire ${societeId}`);


  console.log("pieceJointe: ", file3);

  let binaryContentHexa = null; 

  if (request.body['selectedChoix2']) {

     binaryContentHexa = file3.toString('hex');
  }
    


  let query = `
  UPDATE indicateurs
  SET
    presentationDuClient = '${request.body['presentationDuClient']}',
    interetASuivreLeClient = '${request.body['presentationContratService']}',
    contraintesDuClient = '${request.body['contraintes']}',
    contactsPrivilegies = '${request.body['contactsPrivilegies']}',
    principaleAction = '${request.body['principaleAction']}',
    alertes = '${request.body['principalesAlertes']}',
    nomPieceJointe = '${request.body['selectedChoix2']}',
    typeMimePieceJointe = '${request.body['selectedType']}',
    pieceJointe = 0x${binaryContentHexa}
  WHERE
    id = ${request.params['societeId']};
  `

  console.log( 'query: ',query )
  

  
  database.query(query, (error: QueryError, _: RowDataPacket) => {
   if (error) {
    console.error(`[database]: on updating fields of partenaire ${societeId} error: ${error}`);
   }
   response.send({
    message: `fields of partenaire ${societeId} updated`,
   })
 });

});

router.put('/fieldsOfPartenaire2/:societeId', (request: Request, response: Response) => {

      let societeId = request.params['societeId'];

      console.info(`[put]: fieldsOfPartenaire2 ${societeId}`);

      let query = `
      UPDATE indicateurs
      SET
        nomPieceJointe = null,
        typeMimePieceJointe = null,
        pieceJointe = null
      WHERE
        id = ${request.params['societeId']};  `

      console.log( 'query: ',query ) ;

      database.query(query, (error: QueryError, _: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on updating fields of partenaire ${societeId} error: ${error}`);
      }
      response.send({
        message: `fields of partenaire ${societeId} updated`,
      })
    });

});






//getStatut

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
});



//getContratPartenaire

router.get('/getContratPartenaire/:societeId', (request: Request, response: Response) => {

   let societeId: string = request.params.societeId;

  // let societeId: number = request.params.societeId;

   console.info(`[get]: getContratPartenaire ${societeId}`);
    
   let query = ` SELECT famille,societe,alertes FROM Indicateurs WHERE id = ${societeId}`;       
     
   console.log( 'query: ',query )

   database.query(query, (error: QueryError, result: RowDataPacket) => {
               if (error) {
                 console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
               }

               if (result.length == 0) {
                 console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
               }

               response.send({
                 message: `getContratPartenaire ${societeId}`,
                //  data: result[0],
                 data: result
               })
   })

 


    //getEmailContactsDsiDg

router.get('/getEmailContactsDsiDg/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

 // let societeId: number = request.params.societeId;

  console.info(`[get]: getEmailContactsDsiDg ${societeId}`);
   
  let query = ` SELECT DISTINCT email,abonnement FROM indicateurs,contactsdsidg WHERE indicateurId = ${societeId} order by email`;       
    
  console.log( 'query: ',query )

  database.query(query, (error: QueryError, result: RowDataPacket) => {
              if (error) {
                console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
              }

              if (result.length == 0) {
                console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
              }

              response.send({
                message: `getEmailContactsDsiDg ${societeId}`,
                data: result
              })
  })

}) 






  //  getAllEmail

  router.get('/getAllEmail', (request: Request, response: Response) => {

    console.info(`[get]: getAllEmail `);
  
      let query = `select DISTINCT email,rEmail from utilisateurs order by email`;
  
       console.log ('query: ', query);
  
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
          if (error) {
          console.error(`[database]: on getting all fields of utilisateurs : ${error}`);
          }
          if (result.length == 0) {
          console.warn(`[database]: on getting all fields of utilisateurs: no data retrieved`);
          }
  
  
          console.log('data: ', result)
  
          response.send({
              message: `all fields of utilisateurs ${result} created`,
              data: result
          })
  
      })

    })    



    
});




export { router as partenairesRoutes };
