

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


//  Apostrophe

function Apostrophe (texte : any ) : string {

  return texte.replace("'","''")

} // fonction



// deleteSites

router.delete('/deleteSites', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteSites`); 

  let qr = `TRUNCATE TABLE sites`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'sites deleted',
          });
    });

});


// deleteEp

router.delete('/deleteEp', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteEp`); 

  let qr = `TRUNCATE TABLE ep`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'ep deleted',
          });
    });

});


// deleteEpR

router.delete('/deleteEpR', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteEpR`); 

  let qr = `TRUNCATE TABLE epr`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'epr deleted',
          });
    });

});


// createSites
    
router.get('/createSites',(req, res) => {    

  console.info(`[post]: createSites`);

  let codeSitePhysique = req.query.codeSitePhysique; 

  let codeUnite = req.query.codeUnite; 

  // console.log("  codeSitePhysique: " +  codeSitePhysique);  

  // console.log("  codeUnite: " +  codeUnite);       

    let qr = `INSERT INTO sites (codeSitePhysique,codeUnite) values('${codeSitePhysique}','${codeUnite}')`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data Sitescreated',
                    data: result
                });
    }); 


});



// createEp
    
router.get('/createEp',(req, res) => {    

  console.info(`[post]: createEp`);

  let groupementFiltre =  Apostrophe(req.query.groupementFiltre); 
  let region =  Apostrophe(req.query.region);
  let agence =  Apostrophe(req.query.agence); 
  let nomenclature = req.query.nomenclature; 
  let idAgence = req.query.idAgence; 
  let nDeSerie = req.query.nDeSerie;
  let modelePlayer = req.query.modelePlayer; 
  let modeleEcran =  Apostrophe(req.query.modeleEcran); 
  let nDeSerie2 = req.query.nDeSerie2; 


  // console.log("  codeSitePhysique: " +  codeSitePhysique);  

  // console.log("  codeUnite: " +  codeUnite);       

    let qr = `INSERT INTO ep (groupementFiltre,region,agence,nomenclature,idAgence,nDeSerie,modelePlayer,modeleEcran,nDeSerie2)           
                values('${groupementFiltre}','${region}','${agence}','${nomenclature}','${idAgence}','${nDeSerie}','${modelePlayer}','${modeleEcran}','${nDeSerie2}')`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data ep created',
                    data: result
                });
    }); 


});



// createEpR
    
router.get('/createEpR',(req, res) => {    

  console.info(`[post]: createEpR`);

  
  let groupementFiltre =  Apostrophe(req.query.groupementFiltre); 
  let region =  Apostrophe(req.query.region);
  let agence =  Apostrophe(req.query.agence); 
  let nomenclature = req.query.nomenclature; 
  let idAgence = req.query.idAgence; 
  let nDeSerie = req.query.nDeSerie;
  let modelePlayer = req.query.modelePlayer; 
  let modeleEcran =  Apostrophe(req.query.modeleEcran); 
  let nDeSerie2 = req.query.nDeSerie2; 
  let codeSitePhysique = req.query.codeSitePhysique; 

 

  // console.log("  codeSitePhysique: " +  codeSitePhysique);  

  // console.log("  codeUnite: " +  codeUnite);       

    let qr = `INSERT INTO epr (groupementFiltre,region,agence,
                              nomenclature,idAgence,nDeSerie,modelePlayer,modeleEcran,nDeSerie2, codeSitePhysique)           
                values('${groupementFiltre}','${region}','${agence}','${nomenclature}','${idAgence}',
                '${nDeSerie}','${modelePlayer}','${modeleEcran}','${nDeSerie2}','${codeSitePhysique}')`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data epr created',
                    data: result
                });
    }); 


});




// getAllEp

router.get('/getAllEp', (request: Request, response: Response) => {

  console.info(`[get]: getAllEp `);    

  let query = ` SELECT * FROM ep`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of ep : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of ep : no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of ep ${result} created`,
          data: result
      })      
  })
});


// getAllSites

router.get('/getAllSites', (request: Request, response: Response) => {

  console.info(`[get]: getAllSites `);    

  let query = ` SELECT * FROM sites`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of sites : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of sites: no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of sites ${result} created`,
          data: result
      })      
  })
});



//getRecherche


router.get('/getRecherche', (request: Request, response: Response) => {

  console.info(`[get]: getRecherche`);   

  let query = `SELECT * FROM epr `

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

        console.log(`data: `, result);

  });

})







export { router as operationExcel3Routes };
