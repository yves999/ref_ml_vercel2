import express, { query, Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

let file3 : any;


const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage() });

// Apostrophe

function Apostrophe (texte : any ) : string {

  return texte.replace("'","''")

} // fonction Apostrophe 



 // getRecherchIndicateursIdPj

 router.get('/getRecherchIndicateursIdPj', (request: Request, response: Response) => {

  console.info(`[get]: getRecherchIndicateursIdPj`);   

  let indicateursNomPj = request.query.indicateursNomPj; 

  let idIndicateurs = request.query.idIndicateurs; 

   console.log("indicateursNomPj: " +  indicateursNomPj);  

    console.log("idIndicateurs: " +  idIndicateurs);    

     
   let query = ` SELECT id FROM indicateurspj                                               
                  WHERE idIndicateurs = '${idIndicateurs}' AND  nomPieceJointe = '${indicateursNomPj}'   ` 
    
    console.log( 'query: ',query )

      database.query(query, (error: QueryError, result: RowDataPacket) => {

          if (error) {
            console.error(`[database]: on getting all fields of getRecherchIndicateursIdPj error: ${error}`);
          }
          if (result.length === 0) {
            console.warn(`[database]: on getting all fields of getRecherchIndicateursIdPj : no data retrieved`);
          }
    
          response.send({
            message: `all fields of getRecherchIndicateursIdPj `,
            data: result,
          })
          // console.log(`data: `, result);
    
      });

})


// allFieldsIndicateursPj

router.get('/allFieldsIndicateursPj', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsIndicateursPj `);

  let indCible = request.query.indCible;

  console.log('indCible: ', indCible)

  let query = ` SELECT nomPieceJointe FROM indicateurspj WHERE idIndicateurs = '${indCible}' order by nomPieceJointe`;    


   console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
      console.error(`[database]: on getting all fields of indicateurspj : ${error}`);
      }
      if (result.length == 0) {
      console.warn(`[database]: on getting all fields of indicateurspj: no data retrieved`);
      }
      console.log('data_allFieldsIndicateursPj: ', result)

      response.send({
         message: `all fields of indicateurspj  ${result} created`,
         data: result
      })
   })
});









// createIndicateursPj
    
router.post('/createIndicateursPj/:data',upload.single('file'),(req, res) => {    

  console.info(`[post]: createIndicateursPj `);   

  let idIndicateurs = req.params.data;

  console.log("idIndicateurs: ", idIndicateurs);

  let typeMimePieceJointe = req.file?.mimetype ;

  console.log("typeMimePieceJointe: ", typeMimePieceJointe);

  let nomPieceJointe  = req.file?.originalname;   

  nomPieceJointe  = Apostrophe(nomPieceJointe);

  console.log("nomPieceJointe: ", nomPieceJointe);

  console.log("pieceJointe: ", req.file?.buffer);
  let binaryContentHexa = req.file?.buffer.toString('hex');

  let qr = `INSERT INTO indicateurspj (idIndicateurs,typeMimePieceJointe,nomPieceJointe,pieceJointe)
          values('${idIndicateurs}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa})`;
                        
  console.log( 'qr: ',qr)
 
  database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data indicateurspj created',
                    data: result
                });
    });

});


// /upload/Data/

router.post('/upload/Data/',  upload.single('file'), (req: Request, res: Response) => {


  console.info(`[post]: uploadDataFile Réception d'un fichier`);          
   
   file3 = null;

   file3 = req.file?.buffer ;   
   
   console.log("file3: ", file3);

   console.log("file_buffer: ", file3);

   

      
});






  //getPartenaireInfomation

  // router.get('/allFieldsOfPartenaire', (req: Request , res: Response) => {

  //   console.info(`[get]: getPartenaireInfomation `);

  //   let societeId =  req.query.societeId;

  //   console.log( 'societeId: ',societeId)
  
  //   let qr = `
  //           SELECT
  //             presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
  //             principaleAction, alertes
  //           FROM Indicateurs
  //           WHERE id = ${societeId};
  //         `;      
    
  //   console.log( 'qr: ',qr)
  
  //       database.query(qr, (err, result) => {
          
  //           if (err) {
  //               console.log(err, 'dberr');
  //           }
                      
  //           console.log( 'data: ',result)         
          
  //            res.send({
  //                   messages: 'compteur',
  //                   data:  result            
  //            });         
  
  //       });  
  // });


  
  //getFamille

router.get('/getFamille/:idcible', (req, res) => {
  
  console.info(`[get]: Famille`);

  let idcible = req.params.idcible;

     let qr = ` SELECT famille FROM Indicateurs WHERE id = ${idcible}`;       

   console.log( 'qr: ',qr)

  database.query(qr, (err, result) => {

      if (err) { console.log(err); }
      
      console.log('data: ', result);

      res.send(
          {
              message: 'getFamille',
              data: result
          }
      )

  });
});


  //getFamille2

  router.get('/getFamille2/:idcible', (request: Request, response: Response) => {
      

    console.info(`[get]: getInformationPartenaire`);
  
    let idcible = request.params.idcible;
  


      let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM indicateurs WHERE id = ${idcible}`; 

      // let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM indicateurspj WHERE idIndicateurs = ${idcible}`; 
    
      console.log( 'query: ',query);

      database.query(query, (error: QueryError, result: RowDataPacket) => {
   

        if (error) {
            console.error('Erreur lors de la requête :', error);
            
        }  

         console.log( "result: ", result[0]);

            // Définir les en-têtes de la réponse pour le téléchargement
         response.setHeader('Content-disposition', `attachment; filename="${result[0].nomPieceJointe}"`);
         response.setHeader('Content-type', result[0].typeMimePieceJointe);
        
            // Envoyer le contenu du blob directement dans la réponse
         response.send(result[0].pieceJointe);

   });

}); 



  //getInformationPartenaire

  router.get('/getInformationPartenaire/:idcible', (request: Request, response: Response) => {
      

    console.info(`[get]: getInformationPartenaire`);
  
    let idcible = request.params.idcible;
  


      // let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM indicateurs WHERE id = ${idcible}`; 

      let query = `SELECT typeMimePieceJointe,nomPieceJointe,pieceJointe FROM indicateurspj WHERE id = ${idcible}`; 
    
    
      console.log( 'query: ',query);

      database.query(query, (error: QueryError, result: RowDataPacket) => {
   

        if (error) {
            console.error('Erreur lors de la requête :', error);
            
        }  

         console.log( "result: ", result[0]);

            // Définir les en-têtes de la réponse pour le téléchargement
         response.setHeader('Content-disposition', `attachment; filename="${result[0].nomPieceJointe}"`);
         response.setHeader('Content-type', result[0].typeMimePieceJointe);
        
            // Envoyer le contenu du blob directement dans la réponse
         response.send(result[0].pieceJointe);

   });

}); 



 
  //getSociete

  router.get('/getSociete/:idcible', (req, res) => {
  
    console.info(`[get_partenaires]: Societe`);
  
    let idcible = req.params.idcible;
  
       let qr = ` SELECT societe FROM Indicateurs WHERE id = ${idcible}`;       
  
     console.log( 'qr: ',qr)
  
    database.query(qr, (err, result) => {
  
        if (err) { console.log(err); }
        
        console.log('data: ', result);
  
        res.send(
            {
                message: 'getSociete',
                data: result
            }
        )
  
    });
  });



router.get('/allFieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

     let societeId: string = request.params.societeId;

   // let societeId: number = request.params.societeId;

    console.info(`[get]: allFieldsOfPartenaire ${societeId}`);
 
 
      // if  isNaN(societeId) {


          let query = `
            SELECT famille,societe,
              presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
              principaleAction,alertes,nomPieceJointe,typeMimePieceJointe
            FROM Indicateurs
            WHERE id = ${societeId};
          `;        


        //   let query = `
        //   SELECT 
        //     presentationDuClient, interetASuivreLeClient, contraintesDuClient, contactsPrivilegies,
        //     principaleAction, alertes
        //   FROM Indicateurs
        //   WHERE id = ${societeId};
        // `;        
    
      

          console.log( 'query: ',query )

          database.query(query, (error: QueryError, result: RowDataPacket) => {

                if (error) {
                  console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
                }

                if (result.length == 0) {
                  console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
                }

                response.send({
                  message: `all fields of partenaire ${societeId}`,
                  data: result[0],
                })
           })
        // }

     });
      


  // updatePartenaireInfomation


router.put('/fieldsOfPartenaire/:societeId', (request: Request, response: Response) => {

  let societeId = request.params['societeId'];

  console.info(`[put]: fieldsOfPartenaire ${societeId}`);


  console.log("pieceJointe: ", file3);

  let binaryContentHexa = null; 

  if (request.body['selectedChoix2']) {

     binaryContentHexa = file3.toString('hex');
  }
    


  // let query = `
  // UPDATE indicateurs
  // SET
  //   presentationDuClient = '${request.body['presentationDuClient']}',
  //   interetASuivreLeClient = '${request.body['presentationContratService']}',
  //   contraintesDuClient = '${request.body['contraintes']}',
  //   contactsPrivilegies = '${request.body['contactsPrivilegies']}',
  //   principaleAction = '${request.body['principaleAction']}',
  //   alertes = '${request.body['principalesAlertes']}',
  //   nomPieceJointe = '${request.body['selectedChoix2']}',
  //   typeMimePieceJointe = '${request.body['selectedType']}',
  //   pieceJointe = 0x${binaryContentHexa}
  // WHERE
  //   id = ${request.params['societeId']};
  // `


  let query = `
  UPDATE indicateurs
  SET
    presentationDuClient = '${request.body['presentationDuClient']}',
    interetASuivreLeClient = '${request.body['presentationContratService']}',
    contraintesDuClient = '${request.body['contraintes']}',
    contactsPrivilegies = '${request.body['contactsPrivilegies']}',
    principaleAction = '${request.body['principaleAction']}',
    alertes = '${request.body['principalesAlertes']}',
    dateActu = CURDATE(),
    messageActu = 'La dernière mise à jour a eu lieu dans l"onglet "Partenaires"'
  WHERE
    id = ${request.params['societeId']};
  `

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

// fieldsOfPartenaire2

router.delete('/fieldsOfPartenaire2/:societeId', (request: Request, response: Response) => {

      let societeId = request.params['societeId'];

      console.info(`[delete]: fieldsOfPartenaire2 ${societeId}`);

      // let query = `
      // UPDATE indicateurs
      // SET
      //   nomPieceJointe = null,
      //   typeMimePieceJointe = null,
      //   pieceJointe = null
      // WHERE
      //   id = ${request.params['societeId']};  `

            
      let query= `DELETE FROM indicateurspj WHERE idIndicateurs = '${societeId}'`;



      console.log( 'query: ',query ) ;

      database.query(query, (error: QueryError, _: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on updating fields of partenaire ${societeId} error: ${error}`);
      }
      response.send({
        message: `fields of partenaire ${societeId} updated`,
      })
    });

});






//getStatut

router.get('/statut/:identifiantCible', (req, res) => {
  
  console.info(`[get]: Statut `);

  let identifiantCible = req.params.identifiantCible;

  let qr = `select statut from utilisateurs where identifiant = '${identifiantCible}' `;

   console.log( 'qr: ',qr)

  database.query(qr, (err, result) => {

      if (err) { console.log(err); }
      
      console.log('data: ', result);

      res.send(
          {
              message: 'get Statut',
              data: result
          }
      )

  });
});



//getContratPartenaire

router.get('/getContratPartenaire/:societeId', (request: Request, response: Response) => {

   let societeId: string = request.params.societeId;

  // let societeId: number = request.params.societeId;

   console.info(`[get]: getContratPartenaire ${societeId}`);
    
   let query = ` SELECT famille,societe,alertes FROM Indicateurs WHERE id = ${societeId}`;       
     
   console.log( 'query: ',query )

   database.query(query, (error: QueryError, result: RowDataPacket) => {
               if (error) {
                 console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
               }

               if (result.length == 0) {
                 console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
               }

               response.send({
                 message: `getContratPartenaire ${societeId}`,
                //  data: result[0],
                 data: result
               })
   })

 


    //getEmailContactsDsiDg

router.get('/getEmailContactsDsiDg/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

 // let societeId: number = request.params.societeId;

  console.info(`[get]: getEmailContactsDsiDg ${societeId}`);
   
  let query = ` SELECT DISTINCT email,abonnement FROM indicateurs,contactsdsidg WHERE indicateurId = ${societeId} order by email`;       
    
  console.log( 'query: ',query )

  database.query(query, (error: QueryError, result: RowDataPacket) => {
              if (error) {
                console.error(`[database]: on getting all fields of partenaire ${societeId} error: ${error}`);
              }

              if (result.length == 0) {
                console.warn(`[database]: on getting all fields of partenaire ${societeId}: no data retrieved`);
              }

              response.send({
                message: `getEmailContactsDsiDg ${societeId}`,
                data: result
              })
  })

}) 






  //  getAllEmail

  router.get('/getAllEmail', (request: Request, response: Response) => {

    console.info(`[get]: getAllEmail `);
  
      let query = `select DISTINCT email,rEmail from utilisateurs order by email`;
  
       console.log ('query: ', query);
  
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
          if (error) {
          console.error(`[database]: on getting all fields of utilisateurs : ${error}`);
          }
          if (result.length == 0) {
          console.warn(`[database]: on getting all fields of utilisateurs: no data retrieved`);
          }
  
  
          console.log('data: ', result)
  
          response.send({
              message: `all fields of utilisateurs ${result} created`,
              data: result
          })
  
      })

    })    



    
});


// //getIdentifiant

// router.get('/getIdentifiant/:id', (req, res) => {  
   

//   let societe = req.params.id;  
  

//   console.log(" societe: " + societe); 

//   console.info(`[get]: getIdentifiant `);

//   let qr = `select id from indicateurs where societe = '${societe}' `;

//    console.log( 'qr: ',qr)

//   database.query(qr, (err, result) => {

//       if (err) { console.log(err); }
        

//        console.log('data: ', result);

//       res.send(
//           {
//               message: 'get Identifiant',
//               data: result
//           }
//       )

//   });
// });


//getIdentifiant

router.get('/getIdentifiant/:id', (request: Request, response: Response) => {

  console.info(`[get]: getIdentifiant `);

  let societe = request.params.id; 


   console.log(" societe: " + societe); 

   

   let query = `select id from indicateurs where societe = '${societe}' `;

   console.log( 'query: ',query);

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
      console.error(`[database]: on getting all fields of utilisateurs : ${error}`);
      }
      if (result.length == 0) {
      console.warn(`[database]: on getting all fields of utilisateurs: no data retrieved`);
      }


      console.log('data: ', result)

      response.send({
          message: `get Identifiant ${result}`,
          data: result
           
      })
  })

})    


  // getRechercheNbPiecesJointes

  router.get('/getRechercheNbPiecesJointes/:ind', (req: Request, response: Response) => {

    console.info(`[get]: getRechercheNbPiecesJointes`);

    let ind= req.params.ind;

    let query = ` SELECT count(*) as compteur FROM indicateurspj WHERE idIndicateurs = '${ind}'`; 

    // console.log( 'query: ',query);


    database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
           console.error(`[database]: on getting all fields of indicateurs : ${error}`);
        }
        if (result.length == 0) {
           console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
        }


      //  console.log('data: ', result)

        response.send({
            message: `all fields of indicateurs ${result} created`,
            data: result
        })

    })

});


 
// deletePieceJointe

router.delete('/deletePieceJointe/:fichier', (req: Request, res: Response) => { 


  console.info(`[delete]: deletePieceJointe`);   


    let fichier= req.params.fichier;

    console.log ('fichier: ', fichier)

    let qr = `DELETE FROM indicateurspj  WHERE nomPieceJointe = '${fichier}'`;

    console.log('qr: ',qr);

    database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'deletePieceJointe',
          });
    });

});





    // getRecherche

    router.get('/getRecherche/:societeId', (request: Request, response: Response) => {

      let societeId: string = request.params.societeId;
    
      console.info(`[get]: getRecherche ${societeId}`);
        
      let query = `SELECT famille,societe,presentationDuClient,
                    interetASuivreLeClient,contraintesDuClient,contactsPrivilegies,principaleAction,alertes
                    FROM indicateurs  WHERE id = ${societeId} ORDER BY famille,societe`
    
        
        console.log( 'query: ',query )
    
          database.query(query, (error: QueryError, result: RowDataPacket) => {
            if (error) {
              console.error(`[database]: on getting all fields of contratsigneclient ${societeId} error: ${error}`);
            }
            if (result.length == 0) {
              console.warn(`[database]: on getting all fields of contratsigneclient ${societeId}: no data retrieved`);
            }
    
            response.send({
              message: `all fields of contratsigneclient ${societeId}`,
              data: result,
            })
            console.log(`data: `, result);
          })
      
    });


    
  //getDateActu

router.get('/getDateActu/:idcible', (req, res) => {
  
  console.info(`[get]: getDateActu`);

  let idcible = req.params.idcible;

     let qr = ` SELECT dateActu FROM Indicateurs WHERE id = ${idcible}`;       

   console.log( 'qr: ',qr)

  database.query(qr, (err, result) => {

      if (err) { console.log(err); }
      
      console.log('data: ', result);

      res.send(
          {
              message: 'getDateActu',
              data: result
          }
      )

  });
});



  //getMessageActu

  router.get('/getMessageActu/:idcible', (req, res) => {
  
    console.info(`[get]: getMessageActu`);
  
    let idcible = req.params.idcible;
  
       let qr = ` SELECT messageActu FROM Indicateurs WHERE id = ${idcible}`;       
  
     console.log( 'qr: ',qr)
  
    database.query(qr, (err, result) => {
  
        if (err) { console.log(err); }
        
        console.log('data: ', result);
  
        res.send(
            {
                message: 'getMessageActu',
                data: result
            }
        )
  
    });
  });


export { router as partenairesRoutes };
