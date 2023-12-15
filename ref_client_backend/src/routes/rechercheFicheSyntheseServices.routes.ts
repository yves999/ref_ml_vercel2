

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// getAllFrequence


router.get('/getAllFrequence', (request: Request, response: Response) => {

      console.info(`[get]: getAllFrequence `);  
    
      let query = ` SELECT DISTINCT nom FROM frequence order by nom`;
    
        console.log ('query: ', query);  
    
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of frequence : ${error}`);
        }
        if (result.length == 0) {
          console.warn(`[database]: on getting all fields of frequence: no data retrieved`);
        }   
          console.log('data: ', result)

          response.send({
              message: `all fields of frequence ${result} created`,
              data: result
          })    
      })

});


// getAllType

router.get('/getAllType', (request: Request, response: Response) => {

    console.info(`[get]: getAllType `); 
  
    let query = ` SELECT DISTINCT nom FROM typeechange order by nom`;
  
      console.log ('query: ', query); 
  
    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of typeechange : ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of typeechange: no data retrieved`);
      }
   
      console.log('data: ', result)  
      response.send({
        message: `all fields of typeechange ${result} created`,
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
    


    // getAllSens


            router.get('/getAllSens', (request: Request, response: Response) => {

                console.info(`[get]: getAllSens `); 
            
                let query = ` SELECT DISTINCT nom FROM sensechanges order by nom`;
            
                console.log ('query: ', query); 
            
                database.query(query, (error: QueryError, result: RowDataPacket) => {
                  if (error) {
                      console.error(`[database]: on getting all fields of sensechanges : ${error}`);
                  }
                  if (result.length == 0) {
                      console.warn(`[database]: on getting all fields of sensechanges: no data retrieved`);
                  }
              
                  console.log('data: ', result)  
                  response.send({
                      message: `all fields of sensechanges ${result} created`,
                      data: result
                  })            
                })
            });


//  compteurIdentifiantModif

router.get('/compteurNomPrenomModif/:id', (req, res) => {

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';
    let identifiantCible ='';
    let motPasseCible ='';


    indicateurId =  indicateurId  + ',';

    console.info(`[get]: compteurIdentifiantModif`);


    console.log("indicateurId: " + indicateurId); 

    while (indicateurId[i] !== ',') {
        nomCible = nomCible + indicateurId[i];
        i++;
    }

    console.log(" nomCibleModif: " + nomCible); 

    let j = i + 1

    while (indicateurId[j] !== ',') {
        prenomCible = prenomCible + indicateurId[j];
        j++;
    }

    console.log(" prenomCibleModif: " + prenomCible); 

     let l = j + 1

     while (indicateurId[l] !== ',') {
        identifiantCible = identifiantCible + indicateurId[l];
        l++;
     }
    
    console.log(" identifiantCibleModif: " + identifiantCible); 


     let m = l + 1

     while (indicateurId[m] !== ',') {
        motPasseCible = motPasseCible + indicateurId[m];
        m++;
     }
    
    console.log(" motPasseCibleModif: " + motPasseCible); 

   
    let qr = `SELECT COUNT(*) AS Compteur FROM utilisateurs where nom <> '${nomCible}' and prenom <> '${prenomCible}'
           and Identifiant = '${identifiantCible}' `
    
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
      
        if (err) {
            console.log(err, 'dberr');
        }
                   
        console.log('data: ', result);

       
        res.send({
                messages: 'compteurIdentifiantModif',
                data:  result
                 });
        
    });

});



// return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getRechercheSociete/${frequence},/${type},/${societe},/${sens}`);


// getRechercheSociete

router.get('/getRechercheSociete', (request: Request, response: Response) => {

  console.info(`[get]: getRechercheSociete`);   
  
  let famille = request.query.famille; 
  let frequence = request.query.frequence; 
  let type = request.query.type; 
  let sens = request.query.sens; 

     
  let conditionWhere = '';  
   
   if (famille != '') {       
         conditionWhere = conditionWhere + " AND famille LIKE \'%" + famille + "\%'"
   }

   if (frequence != '') {       
    conditionWhere = conditionWhere + " AND frequenceEchange LIKE \'%" + frequence + "\%'"
   }

   if (type != '') {       
    conditionWhere = conditionWhere + " AND typeEchange LIKE \'%" + type + "\%'"
   }

   if (sens != '') {       
    conditionWhere = conditionWhere + " AND sensEchange LIKE \'%" + sens + "\%'"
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





// router.get('/getRechercheSociete/:id', (request: Request, response: Response) => {

//     let indicateurId = request.params.id;
//     let i = 0;
//     let frequence ='';
//     let type ='';
//     let famille ='';
//     let sens ='';

//     let conditionWhere = '';  

//     indicateurId =  indicateurId  + ',';
  
//     console.info(`[get]: getRechercheSociete`);

   
//     while (indicateurId[i] !== ',') {
//         frequence = frequence + indicateurId[i];
//         i++;
//     }

//     console.log(" frequence: " + frequence); 


  
//     let j = i + 1

//     while (indicateurId[j] !== ',') {
//         type = type + indicateurId[j];
//         j++;
//     }

//     console.log(" type: " + type); 

//      let l = j + 1

//     while (indicateurId[l] !== ',') {
//         famille = famille + indicateurId[l];
//         l++;
//      }
    
//     console.log(" famille: " + famille); 

//      let m = l + 1

//     while (indicateurId[m] !== ',') {
//         sens = sens + indicateurId[m];
//         m++;
//      }
    
//      console.log(" sens: " + sens); 


//      if (frequence != '') {       
//         conditionWhere = "AND frequenceEchange = \'" + frequence + "\'"
//      }

//     //  LIKE '%${indCible}%' 

//     //  LIKE '%${indCible}%' 

//      if (type != '') {       
//         conditionWhere = conditionWhere + "AND typeEchange LIKE \'%" + type + "\%'"
//      }

//      if (sens != '') {       
//       conditionWhere = conditionWhere + "AND sensEchange LIKE \'%" + sens + "\%'"
//      }


//      if (famille != '') {       
//       conditionWhere = conditionWhere + "AND famille LIKE \'%" + famille + "\%'"
//      }



//     //  let qr = `SELECT COUNT(*) AS Compteur FROM utilisateurs where nom <> '${nomCible}' and prenom <> '${prenomCible}'
//     //  and Identifiant = '${identifiantCible}' `

  
//     // let query = "SELECT flux typeEchange societe frequenceEchange sensEchange FROM indicateurs syntheseservices WHERE indicateurs.id = syntheseservices.indicateurId " + conditionWhere + " ORDER BY flux; "

//   //  let query = `SELECT flux,typeEchange,famille,societe,frequenceEchange,sensEchange 
//   //               FROM indicateurs,syntheseservices
//   //               WHERE indicateurs.id = syntheseservices.indicateurId  ` + conditionWhere + `
//   //               ORDER BY famille,societe,flux `

//       // let query = `SELECT flux,typeEchange,famille,societe,frequenceEchange,sensEchange 
//       // FROM indicateurs left JOIN syntheseservices ON indicateurs.id = syntheseservices.indicateurId
//       // WHERE indicateurs.id = indicateurs.id  ` + conditionWhere + `
//       // ORDER BY famille,societe,flux `


   
//       let query = `     
//       SELECT DISTINCT
//              indicateurs.famille,indicateurs.societe,
//              syntheseservices.flux,syntheseservices.descriptionFlux,syntheseservices.typeEchange,syntheseservices.aPreciser2, 
//              syntheseservices.frequenceEchange,syntheseservices.aPreciser,syntheseservices.sensEchange,syntheseservices.circuitIncident,
//              syntheseservices.aPreciser3,syntheseservices.communicationDISI,syntheseservices.nColibri                                
//       FROM indicateurs left JOIN syntheseservices ON indicateurs.id = syntheseservices.indicateurId                                                    
//       WHERE  indicateurs.id = indicateurs.id  ` + conditionWhere + `ORDER BY famille,societe`

      

// //    let query = `
// //      SELECT flux,typeEchange,societe,frequenceEchange,sensEchange FROM indicateurs,syntheseservices
// //        WHERE indicateurs.id = syntheseservices.indicateurId  ORDER BY flux `
  
//       console.log( 'query: ',query )
  
//       database.query(query, (error: QueryError, result: RowDataPacket) => {
//         if (error) {
//           console.error(`[database]: on getting all fields of recherche  error: ${error}`);
//         }
//         if (result.length === 0) {
//           console.warn(`[database]: on getting all fields of recherche : no data retrieved`);
//         }
  
//         response.send({
//           message: `all fields of recherche `,
//           data: result,
//         })
//         // console.log(`data: `, result);
  
//       });
  
//   })



export { router as rechercheFicheSyntheseServicesRoutes };






