import { CreatedSyntheseServicesOutput } from '@sharedModels/syntheseServices.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';


let router: Router = express.Router({ mergeParams: true });

router.get('/allFieldsOfSyntheseServices/:societeId', (request: Request, response: Response) => {

  console.log(`get `);

   let societeId: string = request.params.societeId;

   console.info(`[get]: allFieldsOfSyntheseServices ${societeId}`);


   let query = `
     SELECT
     *
     FROM syntheseservices2
     WHERE indicateurId = ${societeId};
   `;



     console.log( 'query: ',query )

     database.query(query, (error: QueryError, result: RowDataPacket) => {
         if (error) {
           console.error(`[database]: on getting all fields of syntheseservices ${societeId} error: ${error}`);
         }
         if (result.length == 0) {
           console.warn(`[database]: on getting all fields of syntheseservices ${societeId}: no data retrieved`);
         }

         response.send({
           message: `all fields of syntheseservices ${societeId}`,
           data: result,
         })
         console.log(`data: `, result);

       })

});



// router.delete('/:contratSigneClientId', (request: Request, response: Response) => {

//   let contratSigneClientId: string = request.params.contratSigneClientId;

//   console.info(`[delete]: contratSigneClient ${contratSigneClientId}`);

//   let query = `
//     DELETE
//     FROM contratsigneclient
//     WHERE id = ${contratSigneClientId};
//   `;

//   console.log(`query: `, query);

//   database.query(query, (error: QueryError, _: RowDataPacket) => {
//     if (error) {
//       console.error(`[database]: on deleting ${contratSigneClientId} error: ${error}`);
//     }
//     response.send({
//       message: `contratSigneClientId ${contratSigneClientId} deleted`,
//     })
//   });
// });

// return this.http.delete(
//   `${this.baseURL}/syntheseServices/${syntheseServicesId}`
// )

// router.delete('/:syntheseServicesId', (request: Request, response: Response) => {

router.delete('/:syntheseServicesId', (request: Request, response: Response) => {  
 
       console.log(`delete `);

       let syntheseServicesId: string = request.params.syntheseServicesId;

      console.info(`[delete]: syntheseServices ${syntheseServicesId}`);

      let query = `
        DELETE
        FROM syntheseservices2
        WHERE id = ${syntheseServicesId};
      `;

      console.log(`query: `, query);

      database.query(query, (error: QueryError, _: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on deleting ${syntheseServicesId} error: ${error}`);
        }
        response.send({
          message: `syntheseServicesId ${syntheseServicesId} deleted`,
        })
      });
  
});



 




//  router.delete('/:id', (request: Request, response: Response) => {

//     console.log(`delete `);


//     let contratSigneClientId: string = request.params.contratSigneClientId;

//     console.info(`[delete]: contratSigneClient ${contratSigneClientId}`);

//     let query = `
//       DELETE
//       FROM contratsigneclient
//       WHERE id = ${contratSigneClientId};
//     `;

//     console.log(`query: `, query);

//     database.query(query, (error: QueryError, _: RowDataPacket) => {
//       if (error) {
//         console.error(`[database]: on deleting ${contratSigneClientId} error: ${error}`);
//       }
//       response.send({
//         message: `contratSigneClientId ${contratSigneClientId} deleted`,
//       })
//     });

//  });

// return this.http.delete(
//   `${this.baseURL}/syntheseServices/${syntheseServicesId}`
// )



    router.put('/:syntheseServicesId', (request: Request, response: Response) => {

             console.log(` UPDATE `);

            let syntheseServicesId: string = request.params['syntheseServicesId'];
        
            console.info(`[put]: syntheseServices ${syntheseServicesId}`);
        
            let query = `
            UPDATE syntheseservices2
            SET
              flux = '${request.body['flux']}',
              descriptionFlux = '${request.body['descriptionFlux']}',
              typeEchange = '${request.body['typeEchange']}',
              frequenceEchange = '${request.body['frequenceEchange']}',
              aPreciser = '${request.body['aPreciser']}',
              sensEchange = '${request.body['sensEchange']}',
              communicationDISI = '${request.body['communicationDISI']}',
              nColibri = '${request.body['nColibri']}'
            WHERE
              id = ${request.params['syntheseServicesId']};
            `
            console.log(`query: `, query);
        
            database.query(query, (error: QueryError, _: RowDataPacket) => {
              if (error) {
                console.error(`[database]: on updating ${syntheseServicesId} error: ${error}`);
              }
              response.send({
                message: `syntheseServicesId ${syntheseServicesId} updated`,
              })
            });

    });

 
    router.post('/', (request: Request, response: Response) => {

      console.info(`[post]: syntheseServices`);
    
      let query = `
        INSERT INTO syntheseservices2
          (
            flux,
            descriptionFlux,
            typeEchange,
            frequenceEchange,
            aPreciser,
            sensEchange,
            communicationDISI,
            nColibri,
            indicateurId
          )
        VALUES
            (
              '${request.body['flux']}',
              '${request.body['descriptionFlux']}',
              '${request.body['typeEchange']}',
              '${request.body['frequenceEchange']}',
              '${request.body['aPreciser']}',
              '${request.body['sensEchange']}',
              '${request.body['communicationDISI']}',
              '${request.body['nColibri']}',          
               ${request.body['indicateurId']}
            );
       `
    
       console.log(`query: `, query);
    
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on posting syntheseservices error: ${error}`);
        }
      });
    
      let lastSuiviIdQuery = `SELECT LAST_INSERT_ID();`
    
      database.query(lastSuiviIdQuery, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting lastSyntheseServicesId error: ${error}`);
        }
    
        // Transform the output
        //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdSuiviActionsId': '56' }
        let transformedInfo: CreatedSyntheseServicesOutput = {
          createdSyntheseServicesId: Number(result[0]['LAST_INSERT_ID()'])
        }
    
        response.send({
          message: `syntheseServicesId ${result} created`,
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



export { router as syntheseServicesRoutes };

