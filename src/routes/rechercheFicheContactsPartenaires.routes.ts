

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// getAllNom

router.get('/getAllNom', (request: Request, response: Response) => {

    console.info(`[get]: getAllNom `);  
  
     let query = ` SELECT DISTINCT nom FROM contactspartenaires where nom <> '' and nom <> ' ' order by nom;`;

    //  let query = ` SELECT DISTINCT prenom,nom FROM contactspartenaires where nom <> '' and nom <> ' ' order by prenom,nom;`;

    // let query = `SELECT nom,prenom,fonction,famille,societe,direction,email,telephoneMobile,telephoneFixe,probleme 
    //             FROM indicateurs,contactspartenaires
    //             WHERE indicateurs.id = contactspartenaires.indicateurId  ` + conditionWhere + `
    //             ORDER BY famille,societe,nom,prenom `

    // let query = `SELECT DISTINCT nom
    //             FROM indicateurs,contactspartenaires
    //             WHERE indicateurs.id = contactspartenaires.indicateurId and nom <> '' and nom <> ' '
    //             ORDER BY nom,prenom,famille,societe `



    // let query = ` SELECT DISTINCT nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme FROM contactspartenaires where nom <> '' and nom <> ' ' order by nom,prenom;`;
  


    // let query = ` SELECT DISTINCT nom,prenom,fonction,famille,societe,direction,email,telephoneMobile,telephoneFixe,probleme FROM contactspartenaires where nom <> '' and nom <> ' ' order by nom,prenom;`;
  
      console.log ('query: ', query);  
  
    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of nom of contactspartenaires : ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of nom of contactspartenaires: no data retrieved`);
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
  
    let query = ` SELECT DISTINCT prenom FROM contactspartenaires where prenom <> '' and  prenom <> ' ' order by prenom`;
  
      console.log ('query: ', query);  
  
    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of prenom of contactspartenaires : ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of prenom of contactspartenaires: no data retrieved`);
      }   
        console.log('data: ', result)

        response.send({
            message: `all fields of prenom of contactspartenaires ${result} created`,
            data: result
        })    
    })

});


// getAllFonction

router.get('/getAllFonction', (request: Request, response: Response) => {

    console.info(`[get]: getAllFonction `);  
  
    let query = ` SELECT DISTINCT fonction FROM contactspartenaires where fonction <> '' and  fonction <> ' ' order by fonction`;
  
      console.log ('query: ', query);  
  
    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of fonction of contactspartenaires : ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of fonction of contactspartenaires: no data retrieved`);
      }   
        console.log('data: ', result)

        response.send({
            message: `all fields of fonction of contactspartenaires ${result} created`,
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
  
    let query = ` SELECT DISTINCT direction FROM contactspartenaires where direction <> '' and  direction <> ' ' order by direction`;
  
      console.log ('query: ', query);  
  
    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of direction of contactspartenaires : ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of direction of contactspartenaires: no data retrieved`);
      }   
        console.log('data: ', result)

        response.send({
            message: `all fields of direction of contactspartenaires ${result} created`,
            data: result
        })    
    })

});



// getAllEnvoiCommunication

router.get('/getAllEnvoiCommunication', (request: Request, response: Response) => {

  console.info(`[get]: getAllEnvoiCommunication `);  

  let query = ` SELECT DISTINCT envoiCommunication FROM contactspartenaires where envoiCommunication <> '' and  envoiCommunication <> ' ' order by envoiCommunication`;

    console.log ('query: ', query);  

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of envoiCommunication of contactspartenaires : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of envoiCommunication of contactspartenaires: no data retrieved`);
    }   
      console.log('data: ', result)

      response.send({
          message: `all fields of envoiCommunication of contactspartenaires ${result} created`,
          data: result
      })    
  })

});


// getRecherche

router.get('/getRechercheSociete', (request: Request, response: Response) => {

    console.info(`[get]: getRecherche`);   

    let indicateurId = request.params.id;
    let i = 0;
    let j = 0;
    let l = 0;
    let m = 0;
    let n = 0;
    let nom = request.query.nom;
    let prenom =request.query.prenom;
    let fonction =request.query.fonction;
    let famille =request.query.famille;
    let direction =request.query.direction;
    let envoiCommunication =request.query.envoiCommunication;
    

   

    let conditionWhere = '';  

    // indicateurId =  indicateurId  + ',';
  
    // console.info(`[get]: getRecherche`);   


    // while (indicateurId[i] !== ',') {
    //     nom = nom + indicateurId[i];
    //     i++;
    // }

    // console.log(" nom: " + nom); 

    //  j = i + 1

    // while (indicateurId[j] !== ',') {
    //     prenom = prenom + indicateurId[j];
    //     j++;
    // }

    // console.log(" prenom: " + prenom); 

    //  l = j + 1

    // while (indicateurId[l] !== ',') {
    //     fonction = fonction + indicateurId[l];
    //     l++;
    // }

    // console.log(" prenom: " + prenom); 

    //   m = l + 1

    // while (indicateurId[m] !== ',') {
    //     famille = famille + indicateurId[m];
    //     m++;
    //  }
    
    // console.log(" famille: " + famille); 

    // n = m + 1

    // while (indicateurId[n] !== ',') {
    //     direction = direction + indicateurId[n];
    //     n++;
    //  }
    
    //  console.log(" direction: " + direction); 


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

   
     if ( envoiCommunication != '') {      
        conditionWhere = conditionWhere + "AND  envoiCommunication LIKE \'%" +  envoiCommunication + "\%'"
      }
  

     console.log("  conditionWhere: " +  conditionWhere); 



     let query = `SELECT nom,prenom,fonction,famille,societe,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication 
                FROM indicateurs,contactspartenaires
                WHERE indicateurs.id = contactspartenaires.indicateurId  ` + conditionWhere + `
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




export { router as rechercheFicheContactsPartenairesRoutes };






