import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

// getAllDataIndicateurFamille

router.get('/indicateurFamille', (request: Request, response: Response) => {

  console.info(`[get]: getAllDataIndicateurFamille`);

    let query = `select DISTINCT famille from indicateurs order by famille`;

    // console.log ('query: ', query);


    database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
             console.error(`[database]: on getting all fields of indicateurs : ${error}`);
        }
        if (result.length == 0) {
            console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
        }


        // console.log('data: ', result)

        response.send({
            message: `all fields of indicateurs ${result} created`,
            data: result
        })

    })

});


//get Societe

router.get('/indicateurSociete', (req: Request , res: Response) => {

    console.info(`[get]: get Societe `);

    let familleCible =  req.query.familleCible;

    console.log( 'familleCible: ',familleCible)
  
    let qr = `select societe from indicateurs where famille = '${familleCible}' order by societe`
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });






// router.get('/indicateur/:familleCible', (req, res) => {

  
//     console.info(`[get]: Societe `);

//     let familleCible = req.params.familleCible;

//     let qr = `select societe from indicateurs where famille = '${familleCible}' order by societe`;

//      console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

        
//         console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Societe',
//                 data: result
//             }
//         )

//     });
// });


//get PresentationDuClient



router.get('/indicateurPresentation', (req: Request , res: Response) => {

    console.info(`[get]: PresentationDuClient `);    

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select presentationDuClient from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });



    // router.get('/indicateurPresentation/:indicateurCible', (req, res) => {
   
    //     let indicateurCible = req.params.indicateurCible;

    //     console.info(`[get]: PresentationDuClient `);
    
    //     let qr = `select presentationDuClient from indicateurs where societe = '${indicateurCible}'`;
    
    //      console.log( 'qr: ',qr)

    //     database.query(qr, (err, result) => {
    
    //         if (err) { console.log(err); }
              
    
    //          console.log('data: ', result);
    
    //         res.send(
    //             {
    //                 message: 'get Presentation_du_client',
    //                 data: result
    //             }
    //         )
    
    //     });
    // });
    




    //get InteretASuivreLeClient


    router.get('/indicateurInteret', (req: Request , res: Response) => {
    

        console.info(`[get]: InteretASuivreLeClient `);

        let indicateurCible = req.query.indicateurCible;
    
        console.log( 'indicateurCible: ',indicateurCible)
      
        let qr = `select interetASuivreLeClient from indicateurs where societe = '${indicateurCible}'`;
        
        console.log( 'qr: ',qr)
      
            database.query(qr, (err, result) => {
              
                if (err) {
                    console.log(err, 'dberr');
                }
                          
                console.log( 'data: ',result)
      
                // if (result.length > 0) {
              
                    res.send({
    
                        messages: 'compteur',
                        data:  result
                
                    });
                // }
              
      
            });
      
      });






    // router.get('/indicateurInteret/:indicateurCible', (req, res) => {

   
    //         let indicateurCible = req.params.indicateurCible;

    //         console.info(`[get]: InteretASuivreLeClient `);

    //         let qr = `select interetASuivreLeClient from indicateurs where societe = '${indicateurCible}'`;

    //         console.log( 'qr: ',qr)

    //         database.query(qr, (err, result) => {

    //             if (err) { console.log(err); }

                

    //             console.log('data: ', result);

    //             res.send(
    //                 {
    //                     message: 'get Interet_a_suivre_le_client',
    //                     data: result
    //                 }
    //             )

    //         });
    // });


 //get Contraintes


 router.get('/indicateurContraintes', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurContraintes `);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select contraintesDuClient from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });






//  router.get('/indicateurContraintes/:indicateurCible', (req, res) => {

//     console.info(`[get]: Contraintes `);
   
//     let indicateurCible = req.params.indicateurCible;    

//     let qr = `select contraintesDuClient from indicateurs where societe = '${indicateurCible}'`;

//      console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//          console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Contraintes',
//                 data: result
//             }
//         )

//     });
// });



 //get Contacts



 router.get('/indicateurContacts', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurContacts `);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select contactsPrivilegies from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


//  router.get('/indicateurContacts/:indicateurCible', (req, res) => {

//     console.info(`[get]: Contacts `);
   
//     let indicateurCible = req.params.indicateurCible;   

//     let qr = `select contactsPrivilegies from indicateurs where societe = '${indicateurCible}'`;

//      console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//          console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Contacts',
//                 data: result
//             }
//         )

//     });
// });



 //get Principale

 router.get('/indicateurPrincipale', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurPrincipale `);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select principaleAction from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });






//  router.get('/indicateurPrincipale/:indicateurCible', (req, res) => {

   
    
//     let indicateurCible = req.params.indicateurCible;

//     console.info(`[get]: Principale `);

//     let qr = `select principaleAction from indicateurs where societe = '${indicateurCible}'`;

//      console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//          console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Principale',
//                 data: result
//             }
//         )

//     });
// });


 //get Alertes

 router.get('/indicateurAlertes', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurAlertes `);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select alertes from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


  
 //get nomPieceJointe

 router.get('/indicateurNomPieceJointe', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurNomPieceJointe`);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select nomPieceJointe from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });



    
 //get indicateurTypeMimePieceJointe

 router.get('/indicateurTypeMimePieceJointe', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurTypeMimePieceJointe`);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select typeMimePieceJointe from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


//get indicateurPieceJointe

router.get('/indicateurPieceJointe', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurPieceJointe`);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select pieceJointe from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


//  router.get('/indicateurAlertes/:indicateurCible', (req, res) => {

//     console.info(`[get]: get Alertes`);
   
//     let indicateurCible = req.params.indicateurCible;    

//     let qr = `select alertes from indicateurs where societe = '${indicateurCible}'`;

//      console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//          console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Alertes',
//                 data: result
//             }
//         )

//     });
// });

 //get Id

 router.get('/indicateurId', (req: Request , res: Response) => {
    

    console.info(`[get]: indicateurId `);

    let indicateurCible = req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select id from indicateurs where societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });



//  router.get('/indicateurId/:indicateurCible', (req, res) => {

//     console.info(`[get]: get Id `)
   
//     let indicateurCible = req.params.indicateurCible;

    
//     let qr = `select id from indicateurs where societe = '${indicateurCible}'`;

//      console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//          console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Id',
//                 data: result
//             }
//         )

//     });
// });


//  compteur Indicateur Create

router.get('/indicateurCompteurCreate', (req: Request , res: Response) => {

    console.info(`[get]: compteur Indicateur Create `);

    let IndicateurCreate =  req.query.IndicateurCreate;
  
    let qr = `SELECT COUNT(*) AS Compteur FROM indicateurs WHERE societe = '${IndicateurCreate}'`
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({
                    messages: 'compteur',
                    data:  result            
                });
            // }
          
  
        });
  
  });







// router.get('/indicateurCompteurCreate/:IndicateurCreate', (req, res) => {


//     console.info(`[get]: CompteurCreate `);


//     let IndicateurCreate = req.params.IndicateurCreate;


//     let qr = `SELECT COUNT(*) AS Compteur FROM indicateurs WHERE societe = '${IndicateurCreate}'`
    
//     console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {
      
//         if (err) {
//             console.log(err, 'dberr');
//         }
                   
//         console.log('data: ', result);

       
//         res.send({
//                 messages: 'compteur',
//                 data:  result
//                  });
        
//     });

// });

// create data indicateur

router.post('/indicateur', (req, res) => {


    console.info(`[post]: create data indicateur `);

    // //console.log('postdata');

    // console.log(req.body, 'createdata');

    let Famille = req.body['selectedFamille'];
    let Societe = req.body['selectedIndicateur']; 
    let Presentation_du_client = req.body['selectedPresentationPartenaire'];
    let Interet_a_suivre_le_client = req.body['selectedPresentationContrat'];

    // //console.log('createdata', Societe);

    let qr = `INSERT INTO indicateurs (famille,societe,presentationDuClient,interetASuivreLeClient) values('${Famille}','${Societe}','${Presentation_du_client}','${Interet_a_suivre_le_client}')`;

    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }
        
        // //console.log('Result:', result)

        console.log('data: ', result);


        res.send({
            message: 'data indicateur created',
            data: result
        });
    });

});


//  UPDATE indicateur data

// router.put('/indicateurUpdate/:oldSociete', (req, res) => { 

router.put('/indicateurUpdate', (req, res) => { 

    console.info(`[put]: UPDATE indicateur data `);
    
    let newFamille = req.body['selectedFamille'];
  
    let newSociete = req.body['selectedIndicateur'];

    let newId = req.body['selectedId'];

    // let oldSociete = req.params.oldSociete;
     
    let newPresentation_du_client = req.body['selectedPresentationPartenaire'];
    let newInteret_a_suivre_le_client = req.body['selectedPresentationContrat'];

  
    let qr = `UPDATE indicateurs SET famille = '${newFamille}',societe = '${newSociete}',presentationDuClient = '${newPresentation_du_client}',interetASuivreLeClient = '${newInteret_a_suivre_le_client}'       
               WHERE id = '${newId}'`;	

    // let qr = `UPDATE indicateurs SET famille = '${newFamille}',societe = '${newSociete}',presentationDuClient = '${newPresentation_du_client}',interetASuivreLeClient = '${newInteret_a_suivre_le_client}'       
    //            WHERE societe = '${oldSociete}'`;	
   
     console.log ( 'qr: ' , qr)

     database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

        //    console.log('data: ', result);
   
           res.send({
               message: 'data indicateur updated',
               data: result
           });
       });
   
   });

   
// DELETE indicateur  


router.delete('/deleteIndicateur/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id indicateur`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM indicateurs WHERE id = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data indicateur deleted',
               data: result
           });
    });
});

   
//  deleteIndicateursPj


router.delete('/deleteIndicateursPj/:idCible', (req, res) => {    
     
    console.info(`[delete]: deleteIndicateursPj`);

    let idCible= req.params.idCible;

    console.log ('idCible: ', idCible)

    let qr = `DELETE FROM indicateurspj WHERE idIndicateurs = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data deleteIndicateursPj',
               data: result
           });
    });
});
   



// DELETE contactspartenaires  

router.delete('/contactsPartenaires/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id contactsPartenaires`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM contactspartenaires WHERE indicateurId = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data id contactsPartenaires deleted',
               data: result
           });
    });
});


// DELETE contactsdsidg  

router.delete('/contactsDsiDg/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id contactsDsiDg`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM contactsdsidg WHERE indicateurId = '${idCible}'`;

    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data id contactsDsiDg deleted',
               data: result
           });
    });
});


// DELETE suivi  

router.delete('/suivi/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id suivi`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM suivi WHERE indicateurId = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data id suivi deleted',
               data: result
           });
    });
});


// DELETE contratSigneClient

router.delete('/contratSigneClient/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id contratsigneclient`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM contratsigneclient WHERE indicateurId = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data id contratsigneclient deleted',
               data: result
           });
    });
});


// DELETE suiviActions

router.delete('/suiviActions/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id suiviActions`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM suiviactions WHERE indicateurId = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data id suiviactions deleted',
               data: result
           });
    });
});



// DELETE syntheseServices

router.delete('/syntheseServices/:idCible', (req, res) => { 
   
     
    console.info(`[delete]: DELETE id syntheseServices`);


    let idCible= req.params.idCible;

     console.log ('idCible: ', idCible)

    let qr = `DELETE FROM syntheseservices WHERE indicateurId = '${idCible}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data id syntheseservices deleted',
               data: result
           });
    });
});


// router.delete('/indicateur/:societe', (req, res) => { 
   
     
//     console.info(`[delete]: DELETE indicateur `);


//     let societe= req.params.societe;

//     // console.log ('societe: ', societe)

//     let qr = `DELETE FROM indicateurs WHERE societe = '${societe}'`;


//     console.log ( 'qr: ' , qr)

//     database.query(qr, (err, result) => {
   
//            if (err) { console.log(err); }

//            console.log('data: ', result);
   
//            res.send({
//                message: 'data indicateur deleted',
//                data: result
//            });
//     });
// });


// delete Data Indicateur_2

router.put('/indicateur/:societe', (req, res) => {
  

    console.info(`[put]: delete Data Indicateur_2 `);

    let Famille = req.body['selectedFamille'];

    let Societe = req.body['selectedIndicateur']
 
    let qr = `UPDATE indicateurs SET famille = 'z_Archives', familleArchive = '${Famille}'  WHERE societe='${Societe}'`;
 
    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {


        if (err) { console.log(err); }

        console.log('data: ', result);

        res.send({
            message: 'data updated',
            data: result
        });
    });

});


// get FamilleArchive




router.get('/indicateurFamilleArchive', (req: Request , res: Response) => {

    console.info(`[get]: get FamilleArchive `);


    let indicateurCible =  req.query.indicateurCible;
  
    let qr = `select familleArchive from indicateurs where societe= '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({
                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });
  




// router.get('/indicateur_Famille_Archive/:indicateurCible', (req, res) => {

//     let indicateurCible = req.params.indicateurCible;

//     console.info(`[get]: Famille_Archive `);

//     //console.log('indicateurCible: ',  indicateurCible);
   
//     let qr = `select familleArchive from indicateurs where societe= '${indicateurCible}'`;

//     console.log('qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }
//         // console.log('data: ', result);
//         res.send(
//             {
//                 message: 'get Famille_Archive',
//                 data: result
//             }
//         )
//     });
// });

// UPDATE Famille_Archive


// return this._http.put(`${this.apiurl}/indicateur_Famille_Archive/${familleArchive}`, data);

// return this._http.put(`${this.apiurl}/indicateur_Famille_Archive_2/${familleArchive}`, data);

router.put('/indicateur_Famille_Archive/:familleArchive', (req, res) => { 
    


     console.info(`[put]: Famille_Archive `);

    let newFamille = req.body['selectedFamille'];
  
    let newSociete = req.body['selectedIndicateur'];
    let familleArchive = req.params.familleArchive;
     
    let newPresentation_du_client = req.body['selectedPresentationPartenaire'];
    let newInteret_a_suivre_le_client = req.body['selectedPresentationContrat'];

    // update  Indicateur  set  Famille = '" + sdSMaRequete_2.Famille_Archive + "'    where IDIndicateur = " + SAI_IDIndicateur

    let qr = `UPDATE indicateurs SET famille = '${familleArchive}'  WHERE societe = '${newSociete}'`;	
   
    //  console.log ( 'qr: ' , qr)

     database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }
   
           res.send({
                // message: 'data indicateur restored',
                  message: "Opération achevée",
                  data: result
           });
       });
   
   });

   




// duplicata indicateur

router.post('/indicateur_2', (req, res) => {


    console.info(`[post]: duplicata indicateur `);

    // //console.log('postdata');

    // console.log(req.body, 'duplicata');

    let Famille = req.body['selectedFamille'];

    // let Societe = req.body['selectedIndicateur'] + "_dupliqué";

    let Societe = req.body['selectedIndicateur'] + "_dup";
   
    let Presentation_du_client = req.body['selectedPresentationPartenaire'];
    let Interet_a_suivre_le_client = req.body['selectedPresentationContrat'];
    let Contraintes = req.body['selectedContraintes'];
    let Contacts = req.body['selectedContacts'];
    let Principale = req.body['selectedPrincipale'];
    let Alertes = req.body['selectedAlertes'];
    let nomPieceJointe = req.body['selectedNomPieceJointe'];
    let typeMimePieceJointe = req.body['selectedTypeMimePieceJointe'];
    let pieceJointe = req.body['selectedPieceJointe'];
    
    // //console.log('duplicata : ', Societe);

//    let qr = `INSERT INTO indicateurs (famille,societe,presentationDuClient,interetASuivreLeClient) values('${Famille}','${Societe}','${Presentation_du_client}','${Interet_a_suivre_le_client}')`;
  
    let qr = `INSERT INTO indicateurs (famille,societe,presentationDuClient,interetASuivreLeClient,contraintesDuClient,
              contactsPrivilegies,principaleAction,alertes,nomPieceJointe,typeMimePieceJointe,pieceJointe)
     values('${Famille}','${Societe}','${Presentation_du_client}','${Interet_a_suivre_le_client}','${Contraintes}','${Contacts}'
     ,'${Principale}','${Alertes}','${nomPieceJointe}','${typeMimePieceJointe}','${pieceJointe}')`;
    
    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {

         console.log('data: ', result);

        if (err) {
            console.log(err, 'dberr');
        }

        res.send({
            message: 'data indicateurs duplicated',
            data: result
        });
    });

});

// get indicateurs Id



router.get('/indicateursId', (req: Request , res: Response) => {


    console.info(`[get]: get indicateurs Id `);

    let societeCible =  req.query.societeCible;
  
    let qr = `SELECT id FROM indicateurs WHERE societe = '${societeCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({
                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });



// router.get('/indicateursId/:indicateurCible', (req, res) => {
 
//     let indicateurCible = req.params.indicateurCible;

//     let qr = `SELECT id FROM indicateurs WHERE societe = '${indicateurCible}'`;

//     console.log('qr: ',qr)

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//          console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get id indicateurs',
//                 data: result
//             }
//         )

//     });
// });

// get indicateurs AllDataContact


router.get('/indicateurAllDataContact', (req: Request , res: Response) => {

    console.info(`[get]: get indicateurs AllDataContact `);

    let idCible =  req.query.idCible;
  
    let qr = `SELECT nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication
       FROM contactspartenaires,indicateurs WHERE contactspartenaires.indicateurId = '${idCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({
                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


// router.get('/indicateurAllDataContact/:idCible', (req, res) => {

//     let idCible = req.params.idCible;

//     let qr = `SELECT nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication
//        FROM contactspartenaires,indicateurs WHERE contactspartenaires.indicateurId = '${idCible}'`;

//     console.log('qr: ',qr);

//     database.query(qr, (err, result) =>  {

//         if (err) { console.log(err); }

//         console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get All Data Contact',
//                 data: result
//             }
//         )

//     });
// });






// create contactsPartenaires (duplicata)


// router.post('/contactsPartenaires/:id', (req, res) => {


//     console.info(`[post]: create contactsPartenaires (duplicata) `);

//     let indicateurCible = req.params.id;

 
//     // //console.log('createdata', Societe);

     
// // let qr = `INSERT INTO contactspartenaires SELECT  indicateurId,nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme
// //  FROM Indicateur,contactspartenaires WHERE indicateurs.id = contactspartenaires.indicateurId
// //  And  indicateurs.id = '${indicateurCible}' ORDER BY contactspartenaires.id`;


//  let qr = `INSERT INTO contactspartenaires(indicateurId,nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme)
//   SELECT  indicateurId,nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme
//    FROM Indicateur,contactspartenaires WHERE indicateurs.id = contactspartenaires.indicateurId
//    And  indicateurs.id = '${indicateurCible}'`;





//     console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {

     
//         console.log('data: ', result);


//         res.send({
//             message: 'data indicateur created',
//         });
//     });

// });



// get contactsPartenaires (duplicata)

router.get('/contactsPartenaires', (req: Request , res: Response) => {

    console.info(`get contactsPartenaires (duplicata) `);

    let indCible =  req.query.indCible;

    console.log( 'familleCible: ',indCible)
  
    let qr = `SELECT  nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication
     FROM Indicateurs,contactspartenaires WHERE indicateurs.id = contactspartenaires.indicateurId
     And  indicateurs.id = '${indCible}' ORDER BY contactspartenaires.id`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });





// router.get('/contactsPartenaires/:indCible', (req, res) => {


//     console.info(`[get]: select contactsPartenaires (duplicata) `);

//     let indicateurCible = req.params.indCible;

 
//     // //console.log('createdata', Societe);

//  let qr = `SELECT  nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication
//  FROM Indicateurs,contactspartenaires WHERE indicateurs.id = contactspartenaires.indicateurId
//  And  indicateurs.id = '${indicateurCible}' ORDER BY contactspartenaires.id`;

//     console.log( 'qr: ',qr)

//     database.query(qr, (err, result) => {
     
//         console.log('data: ', result);

//         res.send({
//             message: 'data indicateur created',
//             data:  result
//         });
//     });

// });



//  compteur Indicateur

router.get('/indicateurCompteur', (req: Request , res: Response) => {

    console.info(`[get]: compteur Indicateur `);

    let indicateurCible =  req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `SELECT COUNT(*) AS Compteur FROM indicateurs WHERE societe = '${indicateurCible}'`
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });







// router.get('/indicateur_Compteur/:indicateurCible', (req, res) => {


//     console.info(`[get]: compteur Indicateur `);

//     let Societe = req.params.indicateurCible;

//     let qr = `SELECT COUNT(*) AS Compteur FROM indicateurs WHERE societe = '${Societe}'`
    
//      console.log ( 'qr: ' , qr)

//     database.query(qr, (err, result) => {
      
//         if (err) {
//             console.log(err, 'dberr');
//         }
                   
//         // console.log('data: ', result);
       
//         res.send({
//                 messages: 'compteur',
//                 data:  result
        
//         });
//     });

// });



// get Famille

router.get('/indicateurFamille2', (req: Request , res: Response) => {

    console.info(`[get]: get Famille `);


    let societeCible =  req.query.societeCible;

    console.log( 'societeCible: ',societeCible)
  
    let qr = `select famille from indicateurs where societe = '${societeCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });




// router.get('/indicateur_Famille/:societeCible', (req, res) => {

//     console.info(`[get]: Famille `);

//     let societeCible = req.params.societeCible;

//     // console.log('societeCible: ', societeCible);
   
//     let qr = `select famille from indicateurs where societe = '${societeCible}'`;

//     console.log('qr: ',qr);

//     database.query(qr, (err, result) => {

//         if (err) { console.log(err); }

//           //console.log('get Famille_Archive');

//         console.log('data: ', result);

//         res.send(
//             {
//                 message: 'get Famille',
//                 data: result
//             }
//         )

//     });
// });


//get PresentationClient


router.get('/indicateurPresentation', (req: Request , res: Response) => {

    console.info(`[get]: get PresentationClient `);


    let indicateurCible =  req.query.indicateurCible;

    console.log( 'indicateurCible: ',indicateurCible)
  
    let qr = `select presentationDuClient from indicateurs where Societe = '${indicateurCible}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  });


    
//    router.get('/indicateur_Presentation/:indicateurCible', (req, res) => {

//         console.info(`[get]: Presentation_du_client `);
   
//         let indicateurCible = req.params.indicateurCible;
    
//         let qr = `select presentationDuClient from indicateurs where Societe = '${indicateurCible}'`;
    
//         console.log('qr: ',qr);

//         database.query(qr, (err, result) => {
    
//             if (err) { console.log(err); }
          
//             console.log('data: ', result);
    
//             res.send(
//                 {
//                     message: 'get Presentation_du_client',
//                     data: result
//                 }
//             )
    
//         });
//     });


    //get InteretSuivreLeclient 

    router.get('/indicateurInteret', (req: Request , res: Response) => {

        console.info(`[get]: get InteretSuivreLeclient `);
    
    
        let indicateurCible =  req.query.indicateurCible;
    
        console.log( 'indicateurCible: ',indicateurCible)

        let qr = `select interetASuivreLeClient from indicateurs where societe = '${indicateurCible}'`;
        
        console.log( 'qr: ',qr)
      
            database.query(qr, (err, result) => {
              
                if (err) {
                    console.log(err, 'dberr');
                }
                          
                console.log( 'data: ',result)
      
                // if (result.length > 0) {
              
                    res.send({
    
                        messages: 'compteur',
                        data:  result
                
                    });
                // }
              
      
            });
      
      });

// createAllDataIndicateursPj (duplicata)

//  return this.http.post(`${this.baseURL}/backend/declarerContrats/createAllDataIndicateursPj/${idCible},${idCibleDup}`,data);
 

router.post('/createAllDataIndicateursPj/:id', (req, res) => {

    console.info(`[post]: createAllDataIndicateursPj`);
         
    let indicateurId = req.params.id;
    let i = 0;
    let idCible ='';
    let idCibleDup ='';


    while (indicateurId[i] !== ',') {
        idCible = idCible + indicateurId[i];
        i++;
    }

    console.log(" idCible: "    + idCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        idCibleDup = idCibleDup + indicateurId[j];
    }

    console.log(" idCibleDup: "  + idCibleDup); 


    let qr = `
            INSERT INTO indicateurspj
                (
                idIndicateurs,
                typeMimePieceJointe,
                nomPieceJointe,
                pieceJointe
                )
                SELECT  '${idCibleDup}',indicateurspj.typeMimePieceJointe,indicateurspj.nomPieceJointe,indicateurspj.pieceJointe
                FROM indicateurs,indicateurspj WHERE indicateurs.id = indicateurspj.idIndicateurs
                And  indicateurs.id = '${idCible}' order by indicateurspj.id`;

  
    console.log ( 'qr: ' , qr)
  
  
    database.query(qr, (err, result) => {
    
            if (err) {
                console.log(err, 'dberr');
            }
    
            console.log('data: ', result);
    
    
            res.send({
                message: 'data indicateurspj created',
                // data: result
            });
    });

});





    // router.get('/indicateur_Interet/:indicateurCible', (req, res) => {


    //     console.info(`[get]: Interet_a_suivre_le_client  `);
    
    //     let indicateurCible = req.params.indicateurCible;

    //     let qr = `select interetASuivreLeClient from indicateurs where societe = '${indicateurCible}'`;

    //     console.log('qr: ',qr);

    //     database.query(qr, (err, result) => {

    //         if (err) { console.log(err); }

    //         // //console.log('get Interet_a_suivre_le_client');

    //         console.log('data: ', result);

    //         res.send(
    //             {
    //                 message: 'get Interet_a_suivre_le_client',
    //                 data: result
    //             }
    //         )

    //     });
    // });

 // create contactsPartenaires (duplicata)

// return this.http.post(`${this.baseURL}/identicateurs/ContactPartenaires/${idCible},${idCibleDup}`,data);
 

  router.post('/ContactsPartenaires/:id', (req, res) => {

        console.info(`[post]: contacts-partenaires`);
             
        let indicateurId = req.params.id;
        let i = 0;
        let idCible ='';
        let idCibleDup ='';


        while (indicateurId[i] !== ',') {
            idCible = idCible + indicateurId[i];
            i++;
        }

        console.log(" idCible: "    + idCible); 

        for (let j = i + 1; j < indicateurId.length; j++ ) {
            idCibleDup = idCibleDup + indicateurId[j];
        }

        console.log(" idCibleDup: "  + idCibleDup); 

        let qr = `
                INSERT INTO contactspartenaires
                    (
                    indicateurId,
                    nom,
                    prenom,
                    fonction,
                    direction,
                    email,
                    telephoneMobile,
                    telephoneFixe,
                    probleme,
                    envoiCommunication
                    )
                    SELECT  '${idCibleDup}',nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication
                    FROM indicateurs,contactspartenaires WHERE indicateurs.id = contactspartenaires.indicateurId
                    And  indicateurs.id = '${idCible}' order by contactspartenaires.id`;

      
        console.log ( 'qr: ' , qr)
      
      
        database.query(qr, (err, result) => {
        
                if (err) {
                    console.log(err, 'dberr');
                }
        
                console.log('data: ', result);
        
        
                res.send({
                    message: 'data ContactsPartenaires created',
                    // data: result
                });
        });

  });



   // create contactsDsiDg (duplicata)

// return this.http.post(`${this.baseURL}/identicateurs/ContactsDsiDg/${idCible},${idCibleDup}`,data);
 

router.post('/ContactsDsiDg/:id', (req, res) => {

    console.info(`[post]: ContactsDsiDg`);
         
    let indicateurId = req.params.id;
    let i = 0;
    let idCible ='';
    let idCibleDup ='';


    while (indicateurId[i] !== ',') {
        idCible = idCible + indicateurId[i];
        i++;
    }

    console.log(" idCible: "    + idCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        idCibleDup = idCibleDup + indicateurId[j];
    }

    console.log(" idCibleDup: "  + idCibleDup); 

    let qr = `
            INSERT INTO contactsdsidg
                (
                indicateurId,
                nom,
                prenom,
                fonction,
                direction,
                email,
                telephoneMobile,
                telephoneFixe,
                probleme
                )
                SELECT  '${idCibleDup}',nom,prenom,fonction,direction,email,telephoneMobile,telephoneFixe,probleme
                FROM indicateurs,contactsdsidg WHERE indicateurs.id = contactsdsidg.indicateurId
                And  indicateurs.id = '${idCible}' order by contactsdsidg.id`;

  
    console.log ( 'qr: ' , qr)
  
  
    database.query(qr, (err, result) => {
    
            if (err) {
                console.log(err, 'dberr');
            }
    
            console.log('data: ', result);
    
    
            res.send({
                message: 'data contactsdsidg created',
                // data: result
            });
    });

});


// create suivi (duplicata)

// return this.http.post(`${this.baseURL}/identicateurs/suivi/${idCible},${idCibleDup}`,data);
 

router.post('/suivi/:id', (req, res) => {

    console.info(`[post]: suivi`);
         
    let indicateurId = req.params.id;
    let i = 0;
    let idCible ='';
    let idCibleDup ='';


    while (indicateurId[i] !== ',') {
        idCible = idCible + indicateurId[i];
        i++;
    }

    console.log(" idCible: "    + idCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        idCibleDup = idCibleDup + indicateurId[j];
    }

    console.log(" idCibleDup: "  + idCibleDup); 


    let qr = `
            INSERT INTO suivi
                (
                indicateurId,
                date,
                nature,
                participants,
                participantsDSI,
                nColibri,
                commentaires
                )
                SELECT  '${idCibleDup}',date,nature,participants,participantsDSI,nColibri,commentaires
                FROM indicateurs,suivi WHERE indicateurs.id = suivi.indicateurId
                And  indicateurs.id = '${idCible}' order by suivi.id`;

  
    console.log ( 'qr: ' , qr)
  
  
    database.query(qr, (err, result) => {
    
            if (err) {
                console.log(err, 'dberr');
            }
    
            console.log('data: ', result);
    
    
            res.send({
                message: 'data suivi created',
                // data: result
            });
    });

});



 // create contratSigneClient (duplicata)

// return this.http.post(`${this.baseURL}/identicateurs/contratSigneClient/${idCible},${idCibleDup}`,data);
 

router.post('/contratSigneClient/:id', (req, res) => {

    console.info(`[post]: contratSigneClient`);
         
    let indicateurId = req.params.id;
    let i = 0;
    let idCible ='';
    let idCibleDup ='';


    while (indicateurId[i] !== ',') {
        idCible = idCible + indicateurId[i];
        i++;
    }

    console.log(" idCible: "    + idCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        idCibleDup = idCibleDup + indicateurId[j];
    }

    console.log(" idCibleDup: "  + idCibleDup); 


    let qr = `
            INSERT INTO contratsigneclient
                (
                indicateurId,
                typeEngagement,
                conclu,
                echeance,
                documentContractuel
                )
                SELECT  '${idCibleDup}',typeEngagement,conclu,echeance,documentContractuel
                FROM indicateurs,contratsigneclient WHERE indicateurs.id = contratsigneclient.indicateurId
                And  indicateurs.id = '${idCible}' order by contratsigneclient.id`;

  
    console.log ( 'qr: ' , qr)
  
  
    database.query(qr, (err, result) => {
    
            if (err) {
                console.log(err, 'dberr');
            }
    
            console.log('data: ', result);
    
    
            res.send({
                message: 'data contratsigneclient created',
                // data: result
            });
    });

});

 // create suiviActions (duplicata)

// return this.http.post(`${this.baseURL}/identicateurs/suiviActions/${idCible},${idCibleDup}`,data);
 

router.post('/suiviActions/:id', (req, res) => {

    console.info(`[post]: suiviActions`);
         
    let indicateurId = req.params.id;
    let i = 0;
    let idCible ='';
    let idCibleDup ='';


    while (indicateurId[i] !== ',') {
        idCible = idCible + indicateurId[i];
        i++;
    }

    console.log(" idCible: "    + idCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        idCibleDup = idCibleDup + indicateurId[j];
    }

    console.log(" idCibleDup: "  + idCibleDup); 




    let qr = `
            INSERT INTO suiviactions
                (
                indicateurId,
                origine,
                descriptionPhenomene,
                actionProposee,
                responsable,
                etat,
                avancement,
                suiviAction,
                closLe,
                datePriseAction,
                echeanceInitiale,
                echeanceActualisee,
                porteSur,
                verificationEfficacite
                )
                SELECT  '${idCibleDup}',origine,descriptionPhenomene,actionProposee,responsable,etat,
                avancement,suiviAction,closLe,datePriseAction,echeanceInitiale,echeanceActualisee,
                porteSur, verificationEfficacite
                FROM indicateurs,suiviactions WHERE indicateurs.id = suiviactions.indicateurId
                And  indicateurs.id = '${idCible}' order by suiviactions.id`;
                


                // let qr = `
                // INSERT INTO syntheseservices
                //     (
                //     indicateurId,
                //     flux,
                //     descriptionFlux,
                //     typeEchange,
                //     frequenceEchange,
                //     aPreciser,
                //     sensEchange,
                //     communicationDISI,
                //     nColibri
                //     )
                //     SELECT  '${idCibleDup}',flux,descriptionFlux,typeEchange,frequenceEchange,
                //     aPreciser,sensEchange,communicationDISI,nColibri
                //     FROM indicateurs,syntheseservices WHERE indicateurs.id = syntheseservices.indicateurId
                //     And  indicateurs.id = '${idCible}' order by syntheseservices.id`;





  
    console.log ( 'qr: ' , qr)
  
  
    database.query(qr, (err, result) => {
    
            if (err) {
                console.log(err, 'dberr');
            }
    
            console.log('data: ', result);
    
    
            res.send({
                message: 'data suiviactions created',
                // data: result
            });
    });

});


 // create syntheseServices (duplicata)

// return this.http.post(`${this.baseURL}/identicateurs/syntheseServices/${idCible},${idCibleDup}`,data);
 

router.post('/syntheseServices/:id', (req, res) => {

    console.info(`[post]: syntheseServices`);
         
    let indicateurId = req.params.id;
    let i = 0;
    let idCible ='';
    let idCibleDup ='';


    while (indicateurId[i] !== ',') {
        idCible = idCible + indicateurId[i];
        i++;
    }

    console.log(" idCible: "    + idCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        idCibleDup = idCibleDup + indicateurId[j];
    }

    console.log(" idCibleDup: "  + idCibleDup); 



    let qr = `
            INSERT INTO syntheseservices
                (
                indicateurId,
                flux,
                descriptionFlux,
                typeEchange,
                frequenceEchange,
                aPreciser,
                sensEchange,
                communicationDISI,
                nColibri,
                aPreciser2,
                circuitIncident,
                aPreciser3
                )
                SELECT  '${idCibleDup}',flux,descriptionFlux,typeEchange,frequenceEchange,
                aPreciser,sensEchange,communicationDISI,nColibri,aPreciser2,circuitIncident,aPreciser3
                FROM indicateurs,syntheseservices WHERE indicateurs.id = syntheseservices.indicateurId
                And  indicateurs.id = '${idCible}' order by syntheseservices.id`;

  
    console.log ( 'qr: ' , qr)
  
  
    database.query(qr, (err, result) => {
    
            if (err) {
                console.log(err, 'dberr');
            }
    
            console.log('data: ', result);
        
            res.send({
                message: 'data syntheseservices created',
                // data: result
            });
    });

});

// getRecherche

router.get('/getRecherche', (request: Request, response: Response) => {

  
    console.info(`[get]: getRecherche }`);
  
  
    let query = `SELECT * FROM indicateurs ORDER BY famille,societe`
  
     console.log( 'query: ',query )
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of indicateurs error: ${error}`);
        }
        if (result.length == 0) {
          console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
        }
  
        response.send({
          message: `all fields of indicateurs`,
          data: result,
        })
        console.log(`data: `, result);
      })
  });



// remplissageHistoriquePage 

// router.post('/remplissageHistoriquePage',(request, res) => {

router.get('/remplissageHistoriquePage',(request, res) => {    

    console.info(`[post]: remplissageHistoriquePage `);
  
    // let page =  request.query.page;

    let page =  Apostrophe(request.query.page);

    console.log ('page: ' + page)
     
    let qr = `
      INSERT INTO historiquepage
        (
          page,
          dateUtilisateur,
          tempsUtilisateur
        )
      VALUES
          (
            '${page}',
             CURDATE(),
             CURTIME()
          );
     `
     console.log( 'qr: ',qr)
  
  
  
      database.query(qr, (err, result) => {
  
          console.log('data: ', result);
  
        if (err) {
            console.log(err, 'dberr');
        }
  
        res.send({
            message: 'data Historique Page ',
            data: result
        });
      });
  
  
   
   });



   
// remplissageJournalLog



router.get('/remplissageJournalLog',(request, res) => {    

                console.info(`[post]: remplissageJournalLog`);
            
                // let page =  request.query.page;

                let log =  Apostrophe(request.query.log);

                console.log ('log: ' + log)
                
                let qr = `
                INSERT INTO journallog (log)
                VALUES
                    (
                        '${log}'
                    );
                `
                console.log( 'qr: ',qr); 
            
                database.query(qr, (err, result) => {
            
                    console.log('data: ', result);
            
                    if (err) {
                        console.log(err, 'dberr');
                    }
            
                    res.send({
                        message: 'data Journal Log',
                        data: result
                    });
                });
  
  
   
   });
  

    
    // Apostrophe

    function Apostrophe (texte : any ) : string {

        return texte.replace("'","''")
    
    } // fonction Apostrophe 
    

  export { router as declarerContratsRoutes };