import { CreatedSuiviActionsOutput } from '@sharedModels/suiviActions.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfSuiviActions/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;

    console.info(`[get]: allFieldsOfSuiviActions ${societeId}`);
;

let query = `
  SELECT
   *
  FROM suiviactions
  WHERE indicateurId = ${societeId};
`;



console.log( 'query: ',query )

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of suiviactions ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of suiviactions ${societeId}: no data retrieved`);
    }

    response.send({
      message: `all fields of suiviactions ${societeId}`,
      data: result,
    })
    console.log(`data: `, result);

  })

});

router.delete('/:suiviActionsId', (request: Request, response: Response) => {

  console.log(`delete `);

        let suiviActionsId: string = request.params.suiviActionsId;

        console.info(`[delete]: suiviActions ${suiviActionsId}`);

        let query = `
          DELETE
          FROM suiviactions
          WHERE id = ${suiviActionsId};
        `;

        console.log(`query: `, query);

        database.query(query, (error: QueryError, _: RowDataPacket) => {
          if (error) {
            console.error(`[database]: on deleting ${suiviActionsId} error: ${error}`);
          }
          response.send({
            message: `suiviActionsId ${suiviActionsId} deleted`,
          })
        });


  });


  router.put('/:suiviActionsId', (request: Request, response: Response) => {

    let suiviActionsId: string = request.params['suiviActionsId'];

    console.info(`[put]: suiviActions ${suiviActionsId}`);

    let query = `
    UPDATE suiviactions
    SET
      origine = '${request.body['origine']}',
      descriptionPhenomene = '${request.body['descriptionPhenomene']}',
      actionProposee = '${request.body['actionProposee']}',
      responsable = '${request.body['responsable']}',
      etat = '${request.body['etat']}',
      avancement = '${request.body['avancement']}',
      suiviAction = '${request.body['suiviAction']}',
      closLe = '${request.body['closLe']}',
      datePriseAction = '${request.body['datePriseAction']}',
      echeanceInitiale = '${request.body['echeanceInitiale']}',
      echeanceActualisee = '${request.body['echeanceActualisee']}',
      porteSur = '${request.body['porteSur']}',
      verificationEfficacite = '${request.body['verificationEfficacite']}'
    WHERE
      id = ${request.params['suiviActionsId']};
    `
    console.log(`query: `, query);

    database.query(query, (error: QueryError, _: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on updating ${suiviActionsId} error: ${error}`);
      }
      response.send({
        message: `suiviActionsId ${suiviActionsId} updated`,
      })
    });
});


router.post('/', (request: Request, response: Response) => {

  console.info(`[post]: suiviActions`);

  let query = `
    INSERT INTO suiviactions
      (
        origine,
        descriptionPhenomene,
        actionProposee,
        responsable,
        etat,
        avancement,
        suiviAction,
        closLe,
        datePriseAction,
        echeanceInitiale,
        echeanceActualisee,
        porteSur,
        verificationEfficacite,
        indicateurId

      )
    VALUES
        (
          '${request.body['origine']}',
          '${request.body['descriptionPhenomene']}',
          '${request.body['actionProposee']}',
          '${request.body['responsable']}',
          '${request.body['etat']}',
          '${request.body['avancement']}',
          '${request.body['suiviAction']}',
          '${request.body['closLe']}',
          '${request.body['datePriseAction']}',
          '${request.body['echeanceInitiale']}',
          '${request.body['echeanceActualisee']}',
          '${request.body['porteSur']}',
          '${request.body['verificationEfficacite']}',
           ${request.body['indicateurId']}
        );
   `

   console.log(`query: `, query);

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on posting suiviactions error: ${error}`);
    }
  });

  let lastSuiviIdQuery = `SELECT LAST_INSERT_ID();`

  database.query(lastSuiviIdQuery, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting lastSuiviId error: ${error}`);
    }

    // Transform the output
    //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdSuiviActionsId': '56' }
    let transformedInfo: CreatedSuiviActionsOutput = {
      createdSuiviActionsId: Number(result[0]['LAST_INSERT_ID()'])
    }

    console.log('data: ', result);

    response.send({
      message: `suiviActionsId ${result} created`,
      data: transformedInfo
    })
  });

});


router.get('/allFieldsEtat', (request: Request, response: Response) => {

  console.info(`[get]: allEtat `);


  let query = ` SELECT DISTINCT nom FROM etat order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of etat  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of etat: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of etat ${result} created`,
      data: result
    })

  })

});



// getRecherche

router.get('/getRecherche/:societeId', (request: Request, response: Response) => {

      let societeId: string = request.params.societeId;

      console.info(`[get]: getRecherche ${societeId}`);

    // let query = ` SELECT * FROM contactspartenaires WHERE indicateurId = ${societeId}`;
        
    let query = `SELECT famille,societe,origine,descriptionPhenomene,actionProposee,responsable,etat,avancement,closLe,
                datePriseAction,echeanceInitiale,echeanceActualisee 
                FROM indicateurs,suiviactions
                WHERE indicateurs.id = suiviactions.indicateurId  AND  indicateurId = ${societeId} 
                ORDER BY famille,societe,origine `

    console.log( 'query: ',query )

      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of suiviactions ${societeId} error: ${error}`);
        }
        if (result.length == 0) {
          console.warn(`[database]: on getting all fields of suiviactions ${societeId}: no data retrieved`);
        }

        response.send({
          message: `all fields of suiviactions ${societeId}`,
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
     messageActu = 'La dernière mise à jour a eu lieu dans l"onglet "Suivi des actions"'
   WHERE
   id = ${request.params['societeId']};`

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













export { router as suiviActionsRoutes };

