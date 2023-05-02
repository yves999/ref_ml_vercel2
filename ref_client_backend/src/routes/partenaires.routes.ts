import express, { query, Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

     let societeId: string = request.params.societeId;

   // let societeId: number = request.params.societeId;

    console.info(`[get]: allFieldsOfPartenaire ${societeId}`);

<<<<<<< HEAD
 
  // let query = `
  //     SELECT
  //       presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
  //       principaleAction, alertes
  //     FROM Indicateurs
  //     WHERE id = ${societeId};
  //   `;



      // if  isNaN(societeId) {
          let query = `
            SELECT
              presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
              principaleAction, alertes
            FROM Indicateurs
            WHERE id = ${societeId};
          `;
        
      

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
=======
    
  // let query = `
  //   SELECT presentationDuClient
  //   FROM Indicateurs
  //   WHERE id = ${societeId};
  // `;

  
  let query = `
    SELECT *
    FROM Indicateurs
    WHERE id = ${societeId};
  `;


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
>>>>>>> backup
      
      console.log('data: ', result);

      res.send(
          {
              message: 'get Statut',
              data: result
          }
      )

  });
});


<<<<<<< HEAD


export { router as partenairesRoutes };
=======
router.put('/:societeId', (request: Request, response: Response) => {
    
  let societeId = request.params['societeId'];

  console.info(`[put]: indicateur-partenaire ${societeId}`);
  
  // let query = `
  // UPDATE indicateurs
  // SET 
  //   famille = '${request.body['famille']}',
  //   societe = '${request.body['societe']}',
  //   presentationDuClient = '${request.body['presentationDuClient']}',
  //   interetASuivreLeClient = '${request.body['presentationContratService']}',
  //   containtesDuClient = '${request.body['contraintes']}',
  //   contactsPrivililegies = '${request.body['contactsPriviligies']}',
  //   principaleAction = '${request.body['principaleAction']}',
  //   alertes = '${request.body['principalesAlertes']}'
  // WHERE 
  //      id = ${request.params['societeId']};
  // `

  let query = `
  UPDATE indicateurs
  SET 
    presentationDuClient = '${request.body['presentationDuClient']}',
    interetASuivreLeClient = '${request.body['presentationContratService']}',
    containtesDuClient = '${request.body['contraintes']}',
    contactsPrivililegies = '${request.body['contactsPriviligies']}',
    principaleAction = '${request.body['principaleAction']}',
    alertes = '${request.body['principalesAlertes']}'
  WHERE 
       id = ${request.params['societeId']};
  `


  console.log ( 'query: ' , query)

  console.info(`[put]: indicateur-partenaire ${societeId}`);

  database.query(query, (error: QueryError, _: RowDataPacket) => {
   if (error) {
    console.error(`[database]: on updating ${societeId} error: ${error}`);
   }
   response.send({
    message: `indicateur-partenaire ${societeId} updated`,
   })
 });
});






export { router as partenairesRoutes };
>>>>>>> backup
