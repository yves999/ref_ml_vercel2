import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;

    console.info(`[get]: allFieldsOfPartenaire ${societeId}`);

    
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
      
    })

  })

});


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