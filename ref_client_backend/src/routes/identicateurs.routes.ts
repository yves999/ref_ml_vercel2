import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

// get all data indicateur_Famille

router.get('/indicateurFamille', (request: Request, response: Response) => {

  console.info(`[get]: indicateurFamille `);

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

router.get('/indicateur/:familleCible', (req, res) => {

  
    console.info(`[get]: Societe `);

    let familleCible = req.params.familleCible;

    let qr = `select societe from indicateurs where famille = '${familleCible}' order by societe`;

     console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }

        
        console.log('data: ', result);

        res.send(
            {
                message: 'get Societe',
                data: result
            }
        )

    });
});


//get PresentationDuClient


    router.get('/indicateurPresentation/:indicateurCible', (req, res) => {
   
        let indicateurCible = req.params.indicateurCible;

        console.info(`[get]: PresentationDuClient `);
    
        let qr = `select presentationDuClient from indicateurs where societe = '${indicateurCible}'`;
    
        // console.log( 'qr: ',qr)

        database.query(qr, (err, result) => {
    
            if (err) { console.log(err); }
              
    
            // console.log('data: ', result);
    
            res.send(
                {
                    message: 'get Presentation_du_client',
                    data: result
                }
            )
    
        });
    });
    




    //get InteretASuivreLeClient

    router.get('/indicateurInteret/:indicateurCible', (req, res) => {

   
    let indicateurCible = req.params.indicateurCible;

    console.info(`[get]: InteretASuivreLeClient `);

    let qr = `select interetASuivreLeClient from indicateurs where societe = '${indicateurCible}'`;

    // console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }

        

        // console.log('data: ', result);

        res.send(
            {
                message: 'get Interet_a_suivre_le_client',
                data: result
            }
        )

    });
});


//  compteur Indicateur Create

router.get('/indicateurCompteurCreate/:IndicateurCreate', (req, res) => {


    let IndicateurCreate = req.params.IndicateurCreate;


    let qr = `SELECT COUNT(*) AS Compteur FROM indicateurs WHERE societe = '${IndicateurCreate}'`
    
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
      
        if (err) {
            console.log(err, 'dberr');
        }
                   
        console.log('data: ', result);

       
        res.send({
                messages: 'compteur',
                data:  result
                 });
        
    });

});

// create data indicateur

router.post('/indicateur', (req, res) => {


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

        // //console.log('Result:', result)

        console.log('data: ', result);


        res.send({
            message: 'data indicateur created',
        });
    });

});


//  UPDATE indicateur data

router.put('/indicateurUpdate/:oldSociete', (req, res) => { 
    
    let newFamille = req.body['selectedFamille'];
  
    let newSociete = req.body['selectedIndicateur'];
    let oldSociete = req.params.oldSociete;
     
    let newPresentation_du_client = req.body['selectedPresentationPartenaire'];
    let newInteret_a_suivre_le_client = req.body['selectedPresentationContrat'];

  
    let qr = `UPDATE indicateurs SET famille = '${newFamille}',societe = '${newSociete}',presentationDuClient = '${newPresentation_du_client}',interetASuivreLeClient = '${newInteret_a_suivre_le_client}'       
               WHERE societe = '${oldSociete}'`;	
   
    //  console.log ( 'qr: ' , qr)

     database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

        //    console.log('data: ', result);
   
           res.send({
               message: 'data indicateur updated',
           });
       });
   
   });

// DELETE indicateur  

router.delete('/indicateur/:societe', (req, res) => { 
   
  
    let societe= req.params.societe;

    // console.log ('societe: ', societe)

    let qr = `DELETE FROM indicateurs WHERE societe = '${societe}'`;


    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
   
           if (err) { console.log(err); }

           console.log('data: ', result);
   
           res.send({
               message: 'data indicateur deleted',
           });
    });
});


// delete Data Indicateur_2

router.put('/indicateur/:societe', (req, res) => {

    // console.log(req.body, 'delete Data Indicateur_2');


    let Famille = req.body['selectedFamille'];

    let Societe = req.body['selectedIndicateur']
 
    let qr = `UPDATE indicateurs SET famille = 'z_Archives', familleArchive = '${Famille}'  WHERE societe='${Societe}'`;
 
    console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {


        if (err) { console.log(err); }

        console.log('data: ', result);

        res.send({
            message: 'data updated',
        });
    });

});


// get Famille_Archive

router.get('/indicateur_Famille_Archive/:indicateurCible', (req, res) => {

    let indicateurCible = req.params.indicateurCible;

    // //console.log('indicateurCible: ',  indicateurCible);
   
    let qr = `select familleArchive from indicateurs where societe= '${indicateurCible}'`;

    console.log('qr: ',qr)
    database.query(qr, (err, result) => {

        if (err) { console.log(err); }

        //  //console.log('get Famille_Archive');

        // console.log('data: ', result);

        res.send(
            {
                message: 'get Famille_Archive',
                data: result
            }
        )

    });
});

// UPDATE Famille_Archive


// return this._http.put(`${this.apiurl}/indicateur_Famille_Archive/${familleArchive}`, data);

// return this._http.put(`${this.apiurl}/indicateur_Famille_Archive_2/${familleArchive}`, data);

router.put('/indicateur_Famille_Archive/:familleArchive', (req, res) => { 
    
    console.log ( 'UPDATE ')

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
           });
       });
   
   });

   
export { router as identicateursRoutes };



// duplicadata indicateur

router.post('/indicateur_2', (req, res) => {


    // //console.log('postdata');

    // console.log(req.body, 'duplicadata');

    let Famille = req.body['selectedFamille'];

    // let Societe = req.body['selectedIndicateur'] + "_dupliqué";

    let Societe = req.body['selectedIndicateur'] + "_dup";
   
    let Presentation_du_client = req.body['selectedPresentationPartenaire'];
    let Interet_a_suivre_le_client = req.body['selectedPresentationContrat'];
    // let Contraintes = req.body['selectedContraintes'];
    // let Contacts = req.body['selectedContacts'];
    // let Principale = req.body['selectedPrincipale'];
    // let Alertes = req.body['selectedAlertes'];
    
    // //console.log('duplicadata : ', Societe);

    // let qr = `INSERT INTO indicateur (Societe) values('${Societe}')`;

    // let qr = `INSERT INTO indicateur (Famille,Societe,Presentation_du_client,Interet_a_suivre_le_client,Contraintes_du_client,Contacts_privilegies,Principale_action,Alertes) values('${Famille}','${Societe}','${Presentation_du_client}','${Interet_a_suivre_le_client}','${Contraintes}','${Contacts}','${Principale}','${Alertes}')`;
  
    let qr = `INSERT INTO indicateurs (famille,societe,presentationDuClient,interetASuivreLeClient) values('${Famille}','${Societe}','${Presentation_du_client}','${Interet_a_suivre_le_client}')`;
  

    // console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {

        // console.log('data: ', result);


        res.send({
            message: 'data indicateurs duplicated',
        });
    });

});



//  compteur Indicateur

router.get('/indicateur_Compteur/:indicateurCible', (req, res) => {


    let Societe = req.params.indicateurCible;

    let qr = `SELECT COUNT(*) AS Compteur FROM indicateurs WHERE societe = '${Societe}'`
    
     console.log ( 'qr: ' , qr)

    database.query(qr, (err, result) => {
      
        if (err) {
            console.log(err, 'dberr');
        }
                   
        // console.log('data: ', result);
       
        res.send({
                messages: 'compteur',
                data:  result
        
        });
    });

});



// get Famille


// return this.http.get(`${this.baseURL}/identicateurs/indicateur_Famille/${societeCible}`);

router.get('/indicateur_Famille/:societeCible', (req, res) => {

    let societeCible = req.params.societeCible;

    console.log('societeCible: ', societeCible);
   
    let qr = `select famille from indicateurs where societe = '${societeCible}'`;

    console.log('qr: ',qr);

    database.query(qr, (err, result) => {

        if (err) { console.log(err); }

          //console.log('get Famille_Archive');

        console.log('data: ', result);

        res.send(
            {
                message: 'get Famille',
                data: result
            }
        )

    });
});


//get Presentation_du_client


    
   router.get('/indicateur_Presentation/:indicateurCible', (req, res) => {
   
        let indicateurCible = req.params.indicateurCible;
    
        let qr = `select presentationDuClient from indicateurs where Societe = '${indicateurCible}'`;
    
        console.log('qr: ',qr);

        database.query(qr, (err, result) => {
    
            if (err) { console.log(err); }
          
            console.log('data: ', result);
    
            res.send(
                {
                    message: 'get Presentation_du_client',
                    data: result
                }
            )
    
        });
    });


    //get Interet_a_suivre_le_client 

    router.get('/indicateur_Interet/:indicateurCible', (req, res) => {

    
        let indicateurCible = req.params.indicateurCible;

        let qr = `select interetASuivreLeClient from indicateurs where societe = '${indicateurCible}'`;

        console.log('qr: ',qr);

        database.query(qr, (err, result) => {

            if (err) { console.log(err); }

            // //console.log('get Interet_a_suivre_le_client');

            console.log('data: ', result);

            res.send(
                {
                    message: 'get Interet_a_suivre_le_client',
                    data: result
                }
            )

        });
    });
    
