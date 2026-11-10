

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// getTypeEngagement

router.get('/getTypeEngagement', (request: Request, response: Response) => {

  console.info(`[get]: getTypeEngagement `);  

  let query = ` SELECT DISTINCT typeEngagement FROM contratsigneclient where typeEngagement <> '' and typeEngagement <> ' ' order by typeEngagement`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of nom of contratsigneclient : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of nom of contratsigneclient : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of nom of contratsigneclient ${result} created`,
          data: result
      })    
  })
});



// getConclu

router.get('/getConclu', (request: Request, response: Response) => {

  console.info(`[get]: getConclu `);  

  let query = ` SELECT DISTINCT conclu FROM contratsigneclient where conclu <> '' and conclu <> ' ' order by conclu`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of nom of contratsigneclient : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of nom of contratsigneclient : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of nom of contratsigneclient ${result} created`,
          data: result
      })    
  })
});




// getEcheance

router.get('/getEcheance', (request: Request, response: Response) => {

  console.info(`[get]: getEcheance `);  

  let query = ` SELECT DISTINCT echeance FROM contratsigneclient where echeance <> '' and echeance <> ' ' order by echeance`;

  console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of nom of contratsigneclient : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of nom of contratsigneclient : no data retrieved`);
    }   

      console.log('data: ', result)

      response.send({
          message: `all fields of nom of contratsigneclient ${result} created`,
          data: result
      })    
  })
});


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

// getRecherche

router.get('/getRechercheSociete', (request: Request, response: Response) => {

  console.info(`[get]: getRecherche`);   
  
  let typeEngagement = request.query.typeEngagement;
  let conclu = request.query.conclu;
  let echeance =request.query.echeance;
  let famille =request.query.famille;
 
  let conditionWhere = '';  


   if (typeEngagement != '') {       
       conditionWhere = "AND typeEngagement LIKE \'%" + typeEngagement + "\%'"
   }

   if (conclu != '') {       
        conditionWhere = conditionWhere + "AND conclu LIKE \'%" + conclu + "\%'"
   }

   if (echeance != '') {       
         conditionWhere = conditionWhere + "AND echeance LIKE \'%" + echeance + "\%'"
   }
  
   if (famille != '') {       
         conditionWhere = conditionWhere + "AND famille LIKE \'%" + famille + "\%'"
   }

   


   console.log("  conditionWhere: " +  conditionWhere); 



  //  let query = `SELECT typeEngagement,conclu,echeance,famille,societe,documentContractuel 
  //             FROM indicateurs,contratsigneclient
  //             WHERE indicateurs.id = contratsigneclient.indicateurId  ` + conditionWhere + `
  //             ORDER BY famille,societe,typeEngagement,conclu,echeance`

       let query = `SELECT typeEngagement,conclu,echeance,famille,societe,documentContractuel 
                 FROM indicateurs left JOIN contratsigneclient ON indicateurs.id = contratsigneclient.indicateurId
                WHERE indicateurs.id = indicateurs.id ` + conditionWhere + `
                ORDER BY famille,societe,typeEngagement,conclu,echeance`
 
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




export { router as rechercheFicheContratsSignesRoutes };






