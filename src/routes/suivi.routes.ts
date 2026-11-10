import { CreatedSuiviOutput } from '@sharedModels/suivi.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfSuivi/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;

    console.info(`[get]: allFieldsOfSuivi ${societeId}`);
;


  let query = `
  SELECT
   id, indicateurId, date, nature, participants, participantsDSI,
   nColibri, commentaires
  FROM suivi
  WHERE indicateurId = ${societeId};
`;

// let query = `
// SELECT
//  *
// FROM suivi
// WHERE indicateurId = ${societeId};
// `;





  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of suivi ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
    }

    response.send({
      message: `all fields of partenaire ${societeId}`,
      data: result,
    })
    console.log(`data: `, result);

  })


  router.delete('/:suiviId', (request: Request, response: Response) => {

    let suiviId: string = request.params.suiviId;
  
    console.info(`[delete]: suivi ${suiviId}`);
  
    let query = `
      DELETE
      FROM suivi
      WHERE id = ${suiviId};
    `;
  
    console.log(`query: `, query);

    database.query(query, (error: QueryError, _: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on deleting ${suiviId} error: ${error}`);
      }
      response.send({
        message: `suivi ${suiviId} deleted`,
      })
    });
  });
  



  router.post('/', (request: Request, response: Response) => {

    console.info(`[post]: suivi`);
  
    let query = `
      INSERT INTO suivi
        (
          date,
          nature,
          participants,
          participantsDSI,
          nColibri,
          commentaires,
          indicateurId
        )
      VALUES
          (
            '${request.body['date']}',
            '${request.body['nature']}',
            '${request.body['participants']}',
            '${request.body['participantsDSI']}',
            '${request.body['nColibri']}',
            '${request.body['commentaires']}',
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
      //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdSuiviId': '56' }
      let transformedInfo: CreatedSuiviOutput = {
        createdSuiviId: Number(result[0]['LAST_INSERT_ID()'])
      }
  
      response.send({
        message: `suivi ${result} created`,
        data: transformedInfo
      })
    });
  
  });
  

  // `${this.baseURL}/suivi/${suiviId}`, updatedSuivi

  router.put('/:suiviId', (request: Request, response: Response) => {

    let suiviId: string = request.params['suiviId'];
  
    console.info(`[put]: suivi ${suiviId}`);
  
    let query = `
    UPDATE suivi
    SET
      date = '${request.body['date']}',
      nature = '${request.body['nature']}',
      participants = '${request.body['participants']}',
      participantsDSI = '${request.body['participantsDSI']}',
      commentaires = '${request.body['commentaires']}',
      nColibri = '${request.body['nColibri']}'
    WHERE
      id = ${request.params['suiviId']};
    `

    console.log(`query: `, query);


    database.query(query, (error: QueryError, _: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on updating ${suiviId} error: ${error}`);
      }
      response.send({
        message: `suivi ${suiviId} updated`,
      })
    });
  });

 
});

router.get('/allFieldsNatureDeLaRencontre', (request: Request, response: Response) => {

  console.info(`[get]: allNatureDeLaRencontre `);


  let query = ` SELECT DISTINCT nom FROM naturedelarencontre order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of naturedelarencontre  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of naturedelarencontre: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of naturedelarencontre ${result} created`,
      data: result
    })

  })

});






      
    // getRecherche

    router.get('/getRecherche/:societeId', (request: Request, response: Response) => {

      let societeId: string = request.params.societeId;

      console.info(`[get]: getRecherche ${societeId}`);

          
      let query = `SELECT famille,societe,date,nature,participants,participantsDSI,nColibri,commentaires 
        FROM indicateurs,suivi
         WHERE indicateurs.id = suivi.indicateurId AND indicateurId = ${societeId} 
          ORDER BY famille,societe,date,nature,participants,participantsDSI `


      console.log( 'query: ',query )

      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of suivi ${societeId} error: ${error}`);
        }
        if (result.length == 0) {
          console.warn(`[database]: on getting all fields of suivi ${societeId}: no data retrieved`);
        }

        response.send({
          message: `all fields of suivi ${societeId}`,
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
          messageActu = 'La dernière mise à jour a eu lieu dans l"onglet "Suivi de la relation partenariale"'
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







export { router as suiviRoutes };
