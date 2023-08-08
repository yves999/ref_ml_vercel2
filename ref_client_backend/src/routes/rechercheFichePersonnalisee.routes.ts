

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



  // getRecherche

router.get('/getRecherchePartenaire', (request: Request, response: Response) => {

    console.info(`[get]: getRecherchePartenaire`);   
    
    let famille = request.query.famille; 

       
    let conditionWhere = '';  
     
     if (famille != '') {       
           conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
     }
  
     
     console.log("  conditionWhere: " +  conditionWhere); 


     let query = `     
     SELECT DISTINCT
             indicateurs.famille,indicateurs.societe,indicateurs.presentationDuClient,indicateurs.interetASuivreLeClient,indicateurs.contraintesDuClient,indicateurs.contactsPrivilegies,indicateurs.principaleAction,indicateurs.alertes
     FROM indicateurs                                                    
     WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`

   
  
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



      router.get('/getRechercheContactPartenaire', (request: Request, response: Response) => {

        console.info(`[get]: getRechercheContactPartenaire`);   
        
        let famille = request.query.famille; 
    
           
        let conditionWhere = '';  
         
         if (famille != '') {       
               conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
         }
      
         
         console.log("  conditionWhere: " +  conditionWhere);  
    
           
         let query = `     
                        SELECT DISTINCT
                               indicateurs.famille,indicateurs.societe,
                               contactspartenaires.nom as nomPar,contactspartenaires.prenom as prenomPar,contactspartenaires.fonction as fonctionPar,contactspartenaires.direction as directionPar,contactspartenaires.email as emailPar,contactspartenaires.telephoneMobile as telephoneMobilePar,contactspartenaires.telephoneFixe as telephoneFixePar,contactspartenaires.probleme as problemePar                         
                        FROM indicateurs left JOIN contactspartenaires ON indicateurs.id = contactspartenaires.indicateurId                                                    
                        WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`
          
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
  
     })

     
     router.get('/getRechercheContactDsi', (request: Request, response: Response) => {

      console.info(`[get]: getRechercheContactDsi`);   
      
      let famille = request.query.famille; 
  
         
      let conditionWhere = '';  
       
       if (famille != '') {       
             conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
       }
    
       
       console.log("  conditionWhere: " +  conditionWhere);  
  
         
       let query = `     
                      SELECT DISTINCT
                             indicateurs.famille,indicateurs.societe,
                             contactsdsidg.nom as nomDsi,contactsdsidg.prenom as prenomDsi,contactsdsidg.fonction as fonctionDsi,contactsdsidg.direction as directionDsi,contactsdsidg.email as emailDsi,contactsdsidg.telephoneMobile as telephoneMobileDsi,contactsdsidg.telephoneFixe as telephoneFixeDsi,contactsdsidg.probleme as problemeDsi 
                     FROM indicateurs left JOIN contactsdsidg ON indicateurs.id = contactsdsidg.indicateurId                                                    
                      WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`
        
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


      router.get('/getRechercheSuivi', (request: Request, response: Response) => {

        console.info(`[get]: getRechercheSuivi`);   
        
        let famille = request.query.famille; 
    
           
        let conditionWhere = '';  
         
         if (famille != '') {       
               conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
         }
      
         
         console.log("  conditionWhere: " +  conditionWhere);  
    
           
         let query = `     
                        SELECT DISTINCT
                               indicateurs.famille,indicateurs.societe,
                               suivi.date,suivi.nature,suivi.participants,suivi.participantsDSI,suivi.nColibri,suivi.commentaires 
                        FROM indicateurs left JOIN suivi ON indicateurs.id = suivi.indicateurId                                                    
                        WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`
          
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

       
      router.get('/getRechercheContrat', (request: Request, response: Response) => {

        console.info(`[get]: getRechercheContrat`);   
        
        let famille = request.query.famille; 
    
           
        let conditionWhere = '';  
         
         if (famille != '') {       
               conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
         }
      
         
         console.log("  conditionWhere: " +  conditionWhere);  
    
           
         let query = `     
                        SELECT DISTINCT
                               indicateurs.famille,indicateurs.societe,
                               contratsigneclient.typeEngagement,contratsigneclient.conclu,contratsigneclient.echeance,contratsigneclient.documentContractuel 
                        FROM indicateurs left JOIN contratsigneclient ON indicateurs.id = contratsigneclient.indicateurId                                                    
                        WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`
          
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


         
      router.get('/getRechercheSuiviActions', (request: Request, response: Response) => {

        console.info(`[get]: getRechercheSuiviActions`);   
        
        let famille = request.query.famille; 
    
           
        let conditionWhere = '';  
         
         if (famille != '') {       
               conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
         }
      
         
         console.log("  conditionWhere: " +  conditionWhere);  
    
           
         let query = `     
                        SELECT DISTINCT
                               indicateurs.famille,indicateurs.societe,
                               suiviactions.origine,suiviactions.descriptionPhenomene,suiviactions.actionProposee,suiviactions.responsable, 
                               suiviactions.etat,suiviactions.avancement,suiviactions.closLe,suiviactions.datePriseAction,
                               suiviactions.echeanceInitiale,suiviactions.echeanceActualisee                              
                        FROM indicateurs left JOIN suiviactions ON indicateurs.id = suiviactions.indicateurId                                                    
                        WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`
          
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


       router.get('/getRechercheSynthese', (request: Request, response: Response) => {

        console.info(`[get]: getRechercheSynthese`);   
        
        let famille = request.query.famille; 
    
           
        let conditionWhere = '';  
         
         if (famille != '') {       
               conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
         }
      
         
         console.log("  conditionWhere: " +  conditionWhere);  
    
           
         let query = `     
                        SELECT DISTINCT
                               indicateurs.famille,indicateurs.societe,
                               syntheseservices.flux,syntheseservices.descriptionFlux,syntheseservices.typeEchange,syntheseservices.aPreciser2, 
                               syntheseservices.frequenceEchange,syntheseservices.aPreciser,syntheseservices.sensEchange,syntheseservices.circuitIncident,
                               syntheseservices.aPreciser3,syntheseservices.communicationDISI,syntheseservices.nColibri                                
                        FROM indicateurs left JOIN syntheseservices ON indicateurs.id = syntheseservices.indicateurId                                                    
                        WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`
          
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

   


  
export { router as rechercheFichePersonnaliseeRoutes };






