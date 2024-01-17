import express, { query, Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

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
              principaleAction, alertes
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

  let query = `
  UPDATE indicateurs
  SET
    presentationDuClient = '${request.body['presentationDuClient']}',
    interetASuivreLeClient = '${request.body['presentationContratService']}',
    contraintesDuClient = '${request.body['contraintes']}',
    contactsPrivilegies = '${request.body['contactsPrivilegies']}',
    principaleAction = '${request.body['principaleAction']}',
    alertes = '${request.body['principalesAlertes']}'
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


    

});




export { router as partenairesRoutes };
