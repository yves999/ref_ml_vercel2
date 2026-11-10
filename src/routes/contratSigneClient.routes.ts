import { CreatedContratSigneClientOutput } from '@sharedModels/contratSigneClient.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfContratSigneClient/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;

    console.info(`[get]: allFieldsOfContratSigneClient ${societeId}`);



// `${this.baseURL}/contratSigneClient/allFieldsOfContratSigneClient/${societeId}`

//   let query = `
//   SELECT
//    id, indicateurId, typeEngagement, conclu, echeance, documentContractuel
//   FROM contratsigneclient
//   WHERE indicateurId = ${societeId};
// `;

let query = `
  SELECT
   *
  FROM contratsigneclient
  WHERE indicateurId = ${societeId};
`;




console.log( 'query: ',query )

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of contratsigneclient ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of contratsigneclient ${societeId}: no data retrieved`);
    }

    response.send({
      message: `all fields of contratsigneclient ${societeId}`,
      data: result,
    })
    console.log(`data: `, result);

  })

});


router.delete('/:contratSigneClientId', (request: Request, response: Response) => {

  let contratSigneClientId: string = request.params.contratSigneClientId;

  console.info(`[delete]: contratSigneClient ${contratSigneClientId}`);

  let query = `
    DELETE
    FROM contratsigneclient
    WHERE id = ${contratSigneClientId};
  `;

  console.log(`query: `, query);

  database.query(query, (error: QueryError, _: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on deleting ${contratSigneClientId} error: ${error}`);
    }
    response.send({
      message: `contratSigneClientId ${contratSigneClientId} deleted`,
    })
  });
});




// router.put('/:contratSigneClientId', (request: Request, response: Response) => {

//   let contratSigneClientId: string = request.params['contratSigneClientId'];

//   console.info(`[put]: contratSigneClient ${contratSigneClientId}`);

//   let query = `
//   UPDATE contratsigneclient
//   SET
//     typeEngagement = '${request.body['typeEngagement']}',
//     conclu = '${request.body['conclu']}',
//     echeance = '${request.body['echeance']}',
//     documentContractuel = '${request.body['documentContractuel']}'
//   WHERE
//     id = ${request.params['contratSigneClientId']};
//   `
//   console.log(`query: `, query);

//   database.query(query, (error: QueryError, _: RowDataPacket) => {
//     if (error) {
//       console.error(`[database]: on updating ${contratSigneClientId} error: ${error}`);
//     }
//     response.send({
//       message: `contratSigneClientId ${contratSigneClientId} updated`,
//     })
//   });
// });


// router.put('/:contactId', (request: Request, response: Response) => {

//   let contactId: string = request.params['contactId'];

//   console.info(`[put]: contact-partenaire ${contactId}`);


 router.put('/:contratSigneClientId', (request: Request, response: Response) => {
//  router.post('/2/:contratSigneClientId', (request: Request, response: Response) => {  

  let contratSigneClientId: string = request.params['contratSigneClientId'];

  console.info(`[put]: contratSigneClient ${contratSigneClientId}`);

  // let query = `
  // UPDATE contratsigneclient
  // SET
  //   typeEngagement = '${request.body['typeEngagement']}',
  //   conclu = DATE_FORMAT( '${request.body['conclu']}' ,"%d/%m/%Y"),
  //   echeance = DATE_FORMAT( '${request.body['echeance']}' ,"%d/%m/%Y"),
  //   documentContractuel = '${request.body['documentContractuel']}'
  // WHERE
  //   id = ${request.params['contratSigneClientId']};
  // `




  let query = `
  UPDATE contratsigneclient
  SET
    typeEngagement = '${request.body['typeEngagement']}',
    conclu = '${request.body['conclu']}',
    echeance = '${request.body['echeance']}',
    documentContractuel = '${request.body['documentContractuel']}'
  WHERE
    id = ${request.params['contratSigneClientId']};
  `


  console.log(`query: `, query);

  database.query(query, (error: QueryError, _: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on updating ${contratSigneClientId} error: ${error}`);
    }
    response.send({
      message: `contratSigneClientId ${contratSigneClientId} updated`,
    })
  });
});



router.post('/', (request: Request, response: Response) => {

  console.info(`[post]: contratSigneClient`);

  // let query = `
  //   INSERT INTO contratsigneclient
  //     (
  //       typeEngagement,
  //       conclu,
  //       echeance,
  //       documentContractuel,
  //       indicateurId
  //     )
  //   VALUES
  //       (
  //         '${request.body['typeEngagement']}',
  //          DATE_FORMAT( '${request.body['conclu']}' ,"%d/%m/%Y"),
  //          DATE_FORMAT( '${request.body['echeance']}' ,"%d/%m/%Y"),
  //         '${request.body['documentContractuel']}',
  //          ${request.body['indicateurId']}
  //       );
  //  `


 


   let query = `
   INSERT INTO contratsigneclient
     (
       typeEngagement,
       conclu,
       echeance,
       documentContractuel,
       indicateurId
     )
   VALUES
       (
         '${request.body['typeEngagement']}',
         '${request.body['conclu']}',
         '${request.body['echeance']}',
         '${request.body['documentContractuel']}',
          ${request.body['indicateurId']}
       );
  `

   console.log(`query: `, query);

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on posting contact-partenaire error: ${error}`);
    }
  });

  let lastSuiviIdQuery = `SELECT LAST_INSERT_ID();`

  database.query(lastSuiviIdQuery, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting lastSuiviId error: ${error}`);
    }

    // Transform the output
    //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdContratSigneClientId': '56' }
    let transformedInfo: CreatedContratSigneClientOutput = {
      createdContratSigneClientId: Number(result[0]['LAST_INSERT_ID()'])
    }

    console.log('data: ', result);

    response.send({
      message: `contratSigneClientId ${result} created`,
      data: transformedInfo
    })
  });

});



 //getSociete

 router.get('/getSociete/:idcible', (req, res) => {
  
      console.info(`[get]: getSociete`);

      
      let idcible = req.params.idcible;

      console.log(`idcible_getSociete:`, idcible );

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


// getRecherche

router.get('/getRecherche/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: getRecherche ${societeId}`);



 let query = `SELECT typeEngagement,conclu,echeance,famille,societe,documentContractuel 
                 FROM indicateurs left JOIN contratsigneclient ON indicateurs.id = contratsigneclient.indicateurId
                WHERE indicateurs.id = indicateurs.id AND  indicateurId = ${societeId} 
                ORDER BY famille,societe,typeEngagement,conclu,echeance`
 


  console.log( 'query: ',query )

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of contratsigneclient ${societeId} error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of contratsigneclient ${societeId}: no data retrieved`);
      }

      response.send({
        message: `all fields of contratsigneclient ${societeId}`,
        data: result,
      })
      console.log(`data: `, result);
    })
    
});


  // updatePartenaireInfomation


  router.put('/updatePartenaireInfomation/:societeId', (request: Request, response: Response) => {

    let societeId = request.params['societeId'];
  
    console.info(`[put]: updatePartenaireInfomation ${societeId}`);
  
  
    let query = `
    UPDATE indicateurs
    SET
      dateActu = CURDATE(),
      messageActu = 'La dernière mise à jour a eu lieu dans l"onglet "Contrats signés"'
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
  



  export { router as contratSigneClientRoutes };
