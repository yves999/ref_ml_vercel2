
import { UtilisateursInfomation } from '@sharedModels/utilisateurs.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

// get all data prenomNom

router.get('/prenomNom', (request: Request, response: Response) => {

  console.info(`[get]: prenomNom `);

    let query = `select DISTINCT nom from utilisateurs order by nom`;

    //  console.log ('query: ', query);

    database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
            console.error(`[database]: on getting all fields of utilisateurs : ${error}`);
        }
        if (result.length == 0) {
           console.warn(`[database]: on getting all fields of utilisateurs: no data retrieved`);
        }

        // console.log('data: ', result)

        response.send({
            message: `all fields of utilisateurs ${result} created`,
            data: result
        })

    })

}); // get all data prenomNom

// get Prenom

router.get('/prenom/:nomCible', (req, res) => {
  
  console.info(`[get]: Prenom `);

              let nomCible = req.params.nomCible;

              let qr = `select prenom from utilisateurs where nom = '${nomCible}' order by prenom`;

            //    console.log( 'qr: ',qr)

              database.query(qr, (err, result) => {

                  if (err) { console.log(err); }
                
                  console.log('data: ', result);

                  res.send(
                      {
                          message: 'get Prenom',
                          data: result
                      }
                  )

              });

}); // get Prenom

// get Identifiant

router.get('/prenomIdentifiant/:id', (req, res) => {
   
    // let prenomCible = req.params.prenomCible;

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';

    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: " + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: " + prenomCible); 

    console.info(`[get]: Identifiant `);

    let qr = `select prenom,identifiant from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

     console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }
          

        //  console.log('data: ', result);

        res.send(
            {
                message: 'get Identifiant',
                data: result
            }
        )

    });

}); // get Identifiant

// get MotPasse

router.get('/prenomMotPasse/:id', (req, res) => {
   
    // let prenomCible = req.params.prenomCible;


    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';


    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: "    + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    console.log(" prenomCible: "    + prenomCible); 

    console.info(`[get]: MotPasse `);

    let qr = `select prenom,motDePasse from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

     console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }
          

         console.log('data: ', result);

        res.send(
            {
                message: 'get MotPasse',
                data: result
            }
        )

    });

}); // get MotPasse


// getEmail

router.get('/prenomEmail/:id', (req, res) => {
   
    // let prenomCible = req.params.prenomCible;

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';

    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: "    + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

    console.info(`[get]: Email `);

    let qr = `select prenom,email from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

    //  console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }          

        //  console.log('data: ', result);

        res.send(
            {
                message: 'get Email',
                data: result
            }
        )
    });

}); // getEmail

// getFonction

router.get('/prenomFonction/:id', (req, res) => {
 
    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';


    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: " + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

     console.info(`[get]: Fonction `);

    let qr = `select prenom,fonction from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

    //  console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }          

        //  console.log('data: ', result);

        res.send(
            {
                message: 'get Fonction',
                data: result
            }
        )

    });

}); // getFonction

// getDescriptionFonction

router.get('/prenomDescriptionFonction/:id', (req, res) => {
   
    
    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';


    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: " + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

     console.info(`[get]: DescriptionFonction `);

    let qr = `select prenom,descriptionFonction from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

    //  console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }          

        //  console.log('data: ', result);

        res.send(
            {
                message: 'get DescriptionFonction',
                data: result
            }
        )

    });

}); // getDescriptionFonction


// getAdministrateur

router.get('/prenomAdministrateur/:id', (req, res) => {
   
    // let prenomCible = req.params.prenomCible;

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';

    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: " + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

    console.info(`[get]: getAdministrateur `);

    let qr = `select prenom,statut from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

    //  console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }

        //  console.log('data: ', result);

        res.send(
            {
                message: 'get Email',
                data: result
            }
        )

    });

}); // getAdministrateur





//  compteurNomPrenom

router.get('/compteurNomPrenom/:id', (req, res) => {

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';

    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: " + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: " + prenomCible); 

    console.info(`[get]: compteurNomPrenom `);


    let qr = `SELECT COUNT(*) AS Compteur FROM utilisateurs where nom = '${nomCible}' and prenom = '${prenomCible}'`
   
    // console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
      
        if (err) {
            console.log(err, 'dberr');
        }
                   
        console.log('data: ', result);

       
        res.send({
                messages: 'compteurNomPrenom',
                data:  result
                 });
        
    });

}); //  compteurNomPrenom



//  compteurIdentifiant

router.get('/compteurIdentifiant/:id', (req, res) => {

    let id = req.params.id;    

    console.info(`[get]: compteurIdentifiant`);

    let qr = `SELECT COUNT(*) AS Compteur FROM utilisateurs where Identifiant = '${id}'`;
   
    // console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
      
        if (err) {
            console.log(err, 'dberr');
        }
                   
        // console.log('data: ', result);
       
        res.send({
                messages: 'compteurIdentifiant',
                data:  result
        });
        
   }); 

}); //  compteurIdentifiant


// createDataUtilisateur

router.post('/utilisateurCreate', (req, res) => {

    console.info(`[post]: create data utilisateur `);
  
    let Nom = req.body['selectedNom'];
    let Prenom = req.body['selectedPrenom']; 
    let Identifiant = req.body['selectedIdentifiant'];
    let MotPasse = req.body['selectedMotPasse'];
    let Email = req.body['selectedEmail'];
    let Fonction = req.body['selectedFonction'];
    let DescriptionFonction = req.body['selectedDescriptionFonction'];
    let Statut = req.body['selectedUtilisateur'];
    let Abonnement = req.body['selectedAbonnement'];

    
   
    let qr = `INSERT INTO utilisateurs (nom,prenom,identifiant,motDePasse,email,fonction,descriptionFonction,statut,rEmail) values('${Nom}','${Prenom}',
                                  '${Identifiant}','${MotPasse}','${Email}','${Fonction}','${DescriptionFonction}','${Statut}','${Abonnement}')`;


    // let qr = `INSERT INTO utilisateurs (nom,prenom,identifiant,email,fonction,descriptionFonction,statut,rEmail) values('${Nom}','${Prenom}',
    //                               '${Identifiant}','${Email}','${Fonction}','${DescriptionFonction}','${Statut}','${Abonnement}')`;

   
    // console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        // console.log('Result:', result)

        // console.log('data: ', result);

        res.send({
            message: 'data utilisateur created',
            data: result
        });
    });

}); // createDataUtilisateur


//  updateDataUtilisateur

router.put('/utilisateurUpdate/:id', (req, res) => { 

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';


    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: "    + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

    console.info(`[put]: updateDataUtilisateur `);
    
    let newNom = req.body['selectedNom'];
    let newPrenom = req.body['selectedPrenom'];      
    let newIdentifiant = req.body['selectedIdentifiant'];
    let newMotPasse = req.body['selectedMotPasse'];
    let newEmail = req.body['selectedEmail'];
    let newFonction = req.body['selectedFonction'];
    let newDescriptionFonction = req.body['selectedDescriptionFonction'];
    let newStatut = req.body['selectedUtilisateur'];
    let newAbonnement = req.body['selectedAbonnement'];

  
    let qr = `UPDATE utilisateurs SET nom = '${newNom}',prenom = '${newPrenom}',identifiant = '${newIdentifiant}',motDePasse = '${newMotPasse}',       
                email = '${newEmail}',fonction = '${newFonction}',descriptionFonction = '${newDescriptionFonction}',statut = '${newStatut}',
                rEmail = '${newAbonnement}'
                  WHERE nom = '${nomCible}' and prenom = '${prenomCible}'`;	

    //  let qr = `UPDATE utilisateurs SET nom = '${newNom}',prenom = '${newPrenom}',identifiant = '${newIdentifiant}',       
    //               email = '${newEmail}',fonction = '${newFonction}',descriptionFonction = '${newDescriptionFonction}',statut = '${newStatut}',
    //               rEmail = '${newAbonnement}'
    //                 WHERE nom = '${nomCible}' and prenom = '${prenomCible}'`;	


     


     database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

            // console.log('data: ', result);
   
           res.send({
               message: 'data utilisateur updated',
               data: result
           });
       });
   
 }); //  updateDataUtilisateur


 

//  updateDataIdUtilisateur

router.put('/updateDataIdUtilisateur/:id', (req, res) => { 

    let indicateurId = req.params.id;

    console.info(`[put]: updateDataIdUtilisateur`);
    
    let newNom = req.body['selectedNom'];
    let newPrenom = req.body['selectedPrenom'];      
    let newIdentifiant = req.body['selectedIdentifiant'];
    let newMotPasse = req.body['selectedMotPasse'];
    let newEmail = req.body['selectedEmail'];
    let newFonction = req.body['selectedFonction'];
    let newDescriptionFonction = req.body['selectedDescriptionFonction'];
    let newStatut = req.body['selectedUtilisateur'];
    let newAbonnement = req.body['selectedAbonnement'];
   

     let qr = `UPDATE utilisateurs SET nom = '${newNom}',prenom = '${newPrenom}',identifiant = '${newIdentifiant}',motDePasse = '${newMotPasse}',     
                  email = '${newEmail}',fonction = '${newFonction}',descriptionFonction = '${newDescriptionFonction}',statut = '${newStatut}',
                  rEmail = '${newAbonnement}'
                    WHERE id = '${indicateurId}' `;	

                    
    //  let qr = `UPDATE utilisateurs SET nom = '${newNom}',prenom = '${newPrenom}',identifiant = '${newIdentifiant}',       
    //               email = '${newEmail}',fonction = '${newFonction}',descriptionFonction = '${newDescriptionFonction}',statut = '${newStatut}',
    //               rEmail = '${newAbonnement}'
    //                 WHERE id = '${indicateurId}' `;	


    //  console.log('qr: ', qr);


     database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

            console.log('data: ', result);
   
           res.send({
               message: 'data utilisateur updated',
               data: result
           });
       });
   
 }); //  updateDataIdUtilisateur



 //  getIdUtilisateur

router.get('/getIdUtilisateur/:id', (req, res) => { 

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';


    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: "    + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

    console.info(`[get]: getIdUtilisateur `);    
   
    let qr = `SELECT id FROM utilisateurs where nom = '${nomCible}' and prenom = '${prenomCible}'`
   
    // console.log ( 'qr: ' , qr)    
    
     database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

            // console.log('data: ', result);
   
           res.send({
               message: '[get]: getIdUtilisateur',
               data: result
           });
       });
   
 });  //  getIdUtilisateur



// deleteDataUtilisateur

router.delete('/utilisateurDelete/:id', (req, res) => { 

    console.info(`[delete]: Utilisateur`);

    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';


    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: "    + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

    let qr = `DELETE FROM utilisateurs WHERE nom = '${nomCible}' and prenom = '${prenomCible}'`;

    //   console.log('qr: ',qr);

      database.query(qr, (err, result) => {
    
            if (err) { console.log(err); }
    
            res.send({
                message: 'Utilisateur deleted',
            });
      });
 
}); // deleteDataUtilisateur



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

    // console.log("indicateurId: " + indicateurId); 

    while (indicateurId[i] !== ',') {
        nomCible = nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCibleModif: " + nomCible); 

    let j = i + 1

    while (indicateurId[j] !== ',') {
        prenomCible = prenomCible + indicateurId[j];
        j++;
    }

    // console.log(" prenomCibleModif: " + prenomCible); 

     let l = j + 1

     while (indicateurId[l] !== ',') {
        identifiantCible = identifiantCible + indicateurId[l];
        l++;
     }
    
    // console.log(" identifiantCibleModif: " + identifiantCible); 


     let m = l + 1

     while (indicateurId[m] !== ',') {
        motPasseCible = motPasseCible + indicateurId[m];
        m++;
     }
    
    // console.log(" motPasseCibleModif: " + motPasseCible); 

   
 

    let qr = `SELECT COUNT(*) AS Compteur FROM utilisateurs where nom <> '${nomCible}' and prenom <> '${prenomCible}'
           and Identifiant = '${identifiantCible}' `
    
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
      
        if (err) {
            console.log(err, 'dberr');
        }
                   
        // console.log('data: ', result);

       
        res.send({
                messages: 'compteurIdentifiantModif',
                data:  result
                 });
        
    });

}); //  compteurIdentifiantModif


// getAbonnement

router.get('/prenomAbonnement/:id', (req, res) => {   
   
    let indicateurId = req.params.id;
    let i = 0;
    let nomCible ='';
    let prenomCible ='';

    while (indicateurId[i] !== ',') {
        nomCible= nomCible + indicateurId[i];
        i++;
    }

    // console.log(" nomCible: " + nomCible); 

    for (let j = i + 1; j < indicateurId.length; j++ ) {
        prenomCible = prenomCible + indicateurId[j];
    }

    // console.log(" prenomCible: "    + prenomCible); 

    console.info(`[get]: getAbonnement `);

    let qr = `select prenom,rEmail from utilisateurs where prenom = '${prenomCible}' and nom = '${nomCible}'`;

    //  console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }          

        //  console.log('data: ', result);

        res.send(
            {
                message: 'get Email',
                data: result
            }
        )

    });

}); // getAbonnement


  // getRecherche

  router.get('/getRecherche', (request: Request, response: Response) => {
  
     console.info(`[get]: getRecherche `);
      
     let query = `SELECT * FROM utilisateurs ORDER BY nom,prenom`     
      
    //   console.log( 'query: ',query )
  
        database.query(query, (error: QueryError, result: RowDataPacket) => {
          if (error) {
            console.error(`[database]: on getting all fields of utilisateurs  error: ${error}`);
          }
          if (result.length == 0) {
            console.warn(`[database]: on getting all fields of utilisateurs }: no data retrieved`);
          }
  
          response.send({
            message: `all fields of utilisateurs `,
            data: result,
          })
        //   console.log(`data: `, result);
        })
    
  });  // getRecherche
   




export { router as utilisateursRoutes };






