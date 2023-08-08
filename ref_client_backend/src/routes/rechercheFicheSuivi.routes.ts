

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// getAllFamille

router.get('/getAllFamille', (request: Request, response: Response) => {

  console.info(`[get]: getAllFamille `);    

  let query = ` SELECT DISTINCT famille FROM indicateurs order by famille`;

  console.log ('query: ', query);    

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

// getAllDate

router.get('/getAllDate', (request: Request, response: Response) => {

  console.info(`[get]: getAllDate `);  

  let query = ` SELECT DISTINCT date FROM suivi where date <> '' and date <> ' ' order by date`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of date of suivi : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of date of suivi : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of date of suivi ${result} created`,
          data: result
      })    
  })
});



// getAllNature

router.get('/getAllNature', (request: Request, response: Response) => {

  console.info(`[get]: getAllNature `);  

  let query = ` SELECT DISTINCT nature FROM suivi where nature <> '' and nature <> ' ' order by nature`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of nature of suivi : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of nature of suivi : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of nature of suivi ${result} created`,
          data: result
      })    
  })
  
});


// getAllParticipants

router.get('/getAllParticipants', (request: Request, response: Response) => {

  console.info(`[get]: getAllParticipants `);  

  let query = ` SELECT DISTINCT participants FROM suivi where participants <> '' and participants <> ' ' order by participants`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of participants of suivi : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of participants of suivi : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of participants of suivi ${result} created`,
          data: result
      })    
  })
});



// getAllparticipantsDSI

router.get('/getAllParticipantsDSI', (request: Request, response: Response) => {

  console.info(`[get]: getAllParticipantsDSI `);  

  let query = ` SELECT DISTINCT participantsDSI FROM suivi where participantsDSI <> '' and participantsDSI <> ' ' order by participantsDSI`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of participantsDSI of suivi : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of participantsDSI of suivi : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of participantsDSI of suivi ${result} created`,
          data: result
      })    
  })
});


// getRecherche

router.get('/getRechercheSociete', (request: Request, response: Response) => {

  console.info(`[get]: getRecherche`);   

  let famille =request.query.famille;
  let date = request.query.date;
  let nature =request.query.nature;
  let participants =request.query.participants;
  let participantsDSI =request.query.participantsDSI;
  
  let conditionWhere = '';  


   if (famille != '') {       
         conditionWhere = conditionWhere + "AND famille LIKE \'%" + famille + "\%'"
   }

   if (date != '') {       
        conditionWhere = conditionWhere + "AND date LIKE \'%" + date + "\%'"
   }

   if (nature != '') {       
         conditionWhere = conditionWhere + "AND nature LIKE \'%" + nature + "\%'"
   }
  
   if (participants != '') {       
         conditionWhere = conditionWhere + "AND participants LIKE \'%" + participants + "\%'"
   }

   if (participantsDSI != '') {      
         conditionWhere = conditionWhere + "AND participantsDSI LIKE \'%" + participantsDSI + "\%'"
   }

   console.log("  conditionWhere: " +  conditionWhere); 

   let query = `SELECT famille,societe,date,nature,participants,participantsDSI,nColibri,commentaires 
              FROM indicateurs,suivi
              WHERE indicateurs.id = suivi.indicateurId  ` + conditionWhere + `
              ORDER BY famille,societe,date,nature,participants,participantsDSI `


    console.log( 'query: ',query )

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of recherche  error: ${error}`);
      }
      if (result.length === 0) {
        console.warn(`[database]: on getting all fields of recherche : no data retrieved`);
      }

      response.send({
        message: `all fields of recherche `,
        data: result,
      })
      // console.log(`data: `, result);

    });

})

export { router as rechercheFicheSuiviRoutes };






