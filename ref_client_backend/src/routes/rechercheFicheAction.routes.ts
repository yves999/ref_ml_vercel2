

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

// getAllOrigine

router.get('/getAllOrigine', (request: Request, response: Response) => {

  console.info(`[get]: getAllOrigine `);  

  let query = ` SELECT DISTINCT origine FROM suiviactions where origine <> '' and origine <> ' ' order by origine`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of origine of suiviactions : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of origine of suiviactions : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of origine of suiviactions ${result} created`,
          data: result
      })    
  })
});


// getAllResponsable

router.get('/getAllResponsable', (request: Request, response: Response) => {

  console.info(`[get]: getAllResponsable `);  

  let query = ` SELECT DISTINCT responsable FROM suiviactions where responsable <> '' and responsable <> ' ' order by responsable`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of responsable of suiviactions : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of responsable of suiviactions : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of responsable of suiviactions ${result} created`,
          data: result
      })    
  })
});


// getAllEtat

router.get('/getAllEtat', (request: Request, response: Response) => {

  console.info(`[get]: getAllEtat `);  

  let query = ` SELECT DISTINCT etat FROM suiviactions where etat <> '' and etat <> ' ' order by etat`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of etat of suiviactions : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of etat of suiviactions : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of etat of suiviactions ${result} created`,
          data: result
      })    
  })
});

// getRecherche

router.get('/getRechercheSociete', (request: Request, response: Response) => {

  console.info(`[get]: getRecherche`);   

  let famille =request.query.famille;
  let origine = request.query.origine;
  let responsable =request.query.responsable;
  let etat = request.query.etat;
 
  
  let conditionWhere = '';  


   if (famille != '') {       
         conditionWhere = conditionWhere + "AND famille LIKE \'%" + famille + "\%'"
   }

   if (origine != '') {       
        conditionWhere = conditionWhere + "AND origine LIKE \'%" + origine + "\%'"
   }

   if (responsable != '') {       
         conditionWhere = conditionWhere + "AND responsable LIKE \'%" + responsable + "\%'"
   }
  
   if (etat != '') {       
         conditionWhere = conditionWhere + "AND etat LIKE \'%" + etat + "\%'"
   }

  
   console.log("  conditionWhere: " +  conditionWhere); 

   let query = `SELECT famille,societe,origine,descriptionPhenomene,actionProposee,responsable,etat,avancement,closLe,
                 datePriseAction,echeanceInitiale,echeanceActualisee 
                FROM indicateurs,suiviactions
                WHERE indicateurs.id = suiviactions.indicateurId  ` + conditionWhere + `
                ORDER BY famille,societe,origine `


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

export { router as rechercheFicheActionRoutes };






