

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// getAllNom

router.get('/getAllNom', (request: Request, response: Response) => {

      console.info(`[get]: getAllNom `);  

      let query = ` SELECT DISTINCT nom FROM contactsdsidg where nom <> '' and nom <> ' ' order by nom;`;

  //  let query = ` SELECT DISTINCT prenom,nom FROM contactsdsidg where nom <> '' and nom <> ' ' order by prenom,nom;`; 

      console.log ('query: ', query);  

      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of nom of contactsdsidg : ${error}`);
        }
        if (result.length == 0) {
          console.warn(`[database]: on getting all fields of nom of contactsdsidg: no data retrieved`);
        }   

          console.log('data: ', result)

          response.send({
              message: `all fields of nom of contactspartenaires ${result} created`,
              data: result
          })    
      })
});


// getAllPrenom

router.get('/getAllPrenom', (request: Request, response: Response) => {

  console.info(`[get]: getAllPrenom `);  

  let query = ` SELECT DISTINCT prenom FROM contactsdsidg where prenom <> '' and  prenom <> ' ' order by prenom`;

    console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of prenom of contactsdsidg : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of prenom of contactsdsidg: no data retrieved`);
    }   
      console.log('data: ', result)

      response.send({
          message: `all fields of prenom of contactsdsidg ${result} created`,
          data: result
      })    
  })

});

// getAllFonction

router.get('/getAllFonction', (request: Request, response: Response) => {

  console.info(`[get]: getAllFonction `);  

  let query = ` SELECT DISTINCT fonction FROM contactsdsidg where fonction <> '' and  fonction <> ' ' order by fonction`;

    console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of fonction of contactsdsidg : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of fonction of contactsdsidg: no data retrieved`);
    }   
      console.log('data: ', result)

      response.send({
          message: `all fields of fonction of contactsdsidg ${result} created`,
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

// getAllDirection

router.get('/getAllDirection', (request: Request, response: Response) => {

  console.info(`[get]: getAllDirection `);  

  let query = ` SELECT DISTINCT direction FROM contactsdsidg where direction <> '' and  direction <> ' ' order by direction`;

    console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of direction of contactsdsidg : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of direction of contactsdsidg: no data retrieved`);
    }   
      console.log('data: ', result)

      response.send({
          message: `all fields of direction of contactsdsidg ${result} created`,
          data: result
      })    
  })

});


// getRecherche

router.get('/getRechercheSociete', (request: Request, response: Response) => {

  console.info(`[get]: getRecherche`);   

  
  let nom = request.query.nom;
  let prenom =request.query.prenom;
  let fonction =request.query.fonction;
  let famille =request.query.famille;
  let direction =request.query.direction;

  let conditionWhere = '';  


   if (nom != '') {       
       conditionWhere = "AND nom LIKE \'%" + nom + "\%'"
   }

   if (prenom != '') {       
        conditionWhere = conditionWhere + "AND prenom LIKE \'%" + prenom + "\%'"
   }

   if (fonction != '') {       
         conditionWhere = conditionWhere + "AND fonction LIKE \'%" + fonction + "\%'"
   }
  
   if (famille != '') {       
         conditionWhere = conditionWhere + "AND famille LIKE \'%" + famille + "\%'"
   }

   if (direction != '') {      
         conditionWhere = conditionWhere + "AND direction LIKE \'%" + direction + "\%'"
   }



   console.log("  conditionWhere: " +  conditionWhere); 



   let query = `SELECT nom,prenom,fonction,famille,societe,direction,email,abonnement,telephoneMobile,telephoneFixe,probleme 
              FROM indicateurs,contactsdsidg
              WHERE indicateurs.id = contactsdsidg.indicateurId  ` + conditionWhere + `
              ORDER BY famille,societe,nom,prenom `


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


export { router as rechercheFicheContactsDsiDgRoutes };






