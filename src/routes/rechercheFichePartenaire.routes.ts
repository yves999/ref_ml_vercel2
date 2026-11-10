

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

  
// getAllSociete

router.get('/getAllSociete', (request: Request, response: Response) => {

    console.info(`[get]: getAllContrat `);    
  
    let query = ` SELECT DISTINCT societe FROM indicateurs order by societe`;
  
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


//   router.get('/getRechercheSociete', (request: Request, response: Response) => {

//     console.info(`[get]: getRecherche`);   
    
//     let typeEngagement = request.query.typeEngagement;
//     let conclu = request.query.conclu;
//     let echeance =request.query.echeance;
//     let famille =request.query.famille;
   
//     let conditionWhere = '';  
  



// getRecherche

router.get('/getRechercheSociete', (request: Request, response: Response) => {

    console.info(`[get]: getRecherche`);   
    
    let famille = request.query.famille;
    let societe = request.query.societe;  

       
    let conditionWhere = '';  
     
     if (famille != '') {       
           conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
     }
  
     if (societe != '') {       
           conditionWhere = conditionWhere + "AND societe LIKE \'%" + societe + "\%'"
     }
  
     console.log("  conditionWhere: " +  conditionWhere); 
  
  
  
     let query = `SELECT famille,societe,presentationDuClient,interetASuivreLeClient,contraintesDuClient,contactsPrivilegies,principaleAction,alertes
                FROM indicateurs  WHERE indicateurs.id = indicateurs.id
                ` + conditionWhere + `ORDER BY famille,societe`
  
  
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


export { router as rechercheFichePartenaireRoutes };






