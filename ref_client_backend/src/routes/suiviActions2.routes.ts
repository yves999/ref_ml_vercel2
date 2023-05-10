import { CreatedSuiviActionsOutput } from '@sharedModels/suiviActions.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfSuiviActions/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;

    console.info(`[get]: allFieldsOfSyntheseServices ${societeId}`);
;

let query = `
  SELECT
   *
  FROM syntheseservices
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

        console.info(`[delete]: syntheseService ${suiviActionsId}`);

        let query = `
          DELETE
          FROM syntheseservices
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

    console.info(`[put]: syntheseService ${suiviActionsId}`);



    let query = `
    UPDATE syntheseservices
    SET
      flux = '${request.body['flux']}',
      descriptionFlux = '${request.body['descriptionFlux']}',
      typeEchange = '${request.body['typeEchange']}',
      aPreciser2 = '${request.body['aPreciser2']}',
      frequenceEchange = '${request.body['frequenceEchange']}',
      aPreciser = '${request.body['aPreciser']}',
      sensEchange = '${request.body['sensEchange']}',
      circuitIncident = '${request.body['circuitIncident']}',
      aPreciser3 = '${request.body['aPreciser3']}',     
      communicationDISI = '${request.body['communicationDISI']}',
      nColibri = '${request.body['nColibri']}'
      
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


// id int AI PK 
// indicateurId int 
// flux text 
// descriptionFlux text 
// typeEchange text 
// frequenceEchange text 
// aPreciser text 
// sensEchange text 
// communicationDISI text 
// nColibri int

router.post('/', (request: Request, response: Response) => {

  console.info(`[post]: syntheseService 
  `);

  let query = `
    INSERT INTO syntheseservices
      (
        flux,
        descriptionFlux,
        typeEchange,
        aPreciser2,
        frequenceEchange,
        aPreciser,
        sensEchange,
        circuitIncident,
        aPreciser3,
        communicationDISI,
        nColibri,        
        indicateurId

      )
    VALUES
        (
          '${request.body['flux']}',
          '${request.body['descriptionFlux']}',
          '${request.body['typeEchange']}',
          '${request.body['aPreciser2']}',
          '${request.body['frequenceEchange']}',
          '${request.body['aPreciser']}',
          '${request.body['sensEchange']}',
          '${request.body['circuitIncident']}',
          '${request.body['aPreciser3,']}',
          '${request.body['communicationDISI']}',
          '${request.body['nColibri']}',          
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

    response.send({
      message: `suiviActionsId ${result} created`,
      data: transformedInfo
    })
  });

});


router.get('/allFieldsFrequence', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsFrequence `);


  let query = ` SELECT DISTINCT nom FROM frequence order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of frequence : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of frequence: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of frequence ${result} created`,
      data: result
    })

  })

});


router.get('/allFieldsSensEchanges', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsSensEchanges `);


  let query = ` SELECT DISTINCT id,nom FROM sensechanges order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of sensechanges  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of sensechanges: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of sensechanges ${result} created`,
      data: result
    })

  })

});



router.get('/allFieldsCircuitIncident', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsCircuitIncident `);


  let query = ` SELECT DISTINCT id,nom FROM circuitincident order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of circuitincident  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of circuitincident: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of circuitincident ${result} created`,
      data: result
    })

  })

});





router.get('/allFieldsCommunicationDISI', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsCommunicationDISI `);


  let query = ` SELECT DISTINCT nom FROM communicationdisi order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of communicationdisi  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of communicationdisi: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of communicationdisi ${result} created`,
      data: result
    })

  })

});


router.get('/allFieldsTypeEchange', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsTypeEchange `);


  let query = ` SELECT DISTINCT nom FROM typeechange order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of typeechange  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of typeechange: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of typeechange ${result} created`,
      data: result
    })

  })

});

// router.delete('/:suiviActionsId', (request: Request, response: Response) => {

router.get('/:indicateurSensEchange', (request: Request, response: Response) => {

  console.info(`[get]: indicateurSensEchange `);

  let indicateurCible = request.params.indicateurSensEchange;

  let query = `select sensEchange from syntheseservices where id = '${indicateurCible}'`;

    console.log( 'query: ',query)


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of communicationdisi  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of communicationdisi: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of communicationdisi ${result} created`,
      data: result
    })

  })

});


export { router as suiviActions2Routes };

