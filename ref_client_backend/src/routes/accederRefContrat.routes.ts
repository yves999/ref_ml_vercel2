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
      
// remplissageHistoriquePage 

// router.post('/remplissageHistoriquePage',(request, res) => {

router.get('/remplissageHistoriquePage',(request, res) => {    

    console.info(`[post]: remplissageHistoriquePage `);
  
    let page =  request.query.page;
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
            message: 'data historique',
            data: result
        });
      });  
   
   });


export { router as accederRefContratRoutes };