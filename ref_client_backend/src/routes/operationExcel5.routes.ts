

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


//  Apostrophe

function Apostrophe (texte : any ) : string {

  return texte.replace("'","''")

} // fonction



// deleteListesRGC

router.delete('/deleteListesRGC', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteListesRGC`); 

  let qr = `TRUNCATE TABLE listesrgc`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'listesrgc deleted',
          });
    });

});


// deleteNomStructure

router.delete('/deleteNomStructure', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteNomStructure`); 

  let qr = `TRUNCATE TABLE nomstructure`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'nomStructure deleted',
          });
    });

});



// deleteListesRGCNomstructure

router.delete('/deleteListesRGCNomstructure', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteListesRGCNomstructure`); 

  let qr = `TRUNCATE TABLE listesrgcnomstructure`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'listesRGCNomstructure deleted',
          });
    });

});


// createListesRGC
    
router.get('/createListesRGC',(req, res) => {    

  console.info(`[post]: createListesRGC`);

  let codeOrganisme = req.query.codeOrganisme; 

  let typeEntite = Apostrophe(req.query.typeEntite); 

  let region = Apostrophe(req.query.region); 

  let nomPrenomRGC = Apostrophe(req.query.nomPrenomRGC); 

  let mailRGC = Apostrophe(req.query.mailRGC); 

  // console.log("  codeSitePhysique: " +  codeSitePhysique);  

  // console.log("  codeUnite: " +  codeUnite);       

    let qr = `INSERT INTO listesrgc (codeOrganisme,typeEntite,region,nomPrenomRGC,mailRGC) 
               values(${codeOrganisme},'${typeEntite}','${region}','${nomPrenomRGC}','${mailRGC}')`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data listesRGC created',
                    data: result
                });
    }); 


});


// createNomStructure
    
router.get('/createNomStructure',(req, res) => {    

  console.info(`[post]: createNomStructure`);

  let region = Apostrophe(req.query.region); 

  let nomStructure = Apostrophe(req.query.nomStructure); 

  let typeEntite = Apostrophe(req.query.typeEntite);   

  let codeOrganisme = req.query.codeOrganisme; 

  // console.log("  codeSitePhysique: " +  codeSitePhysique);  

  // console.log("  codeUnite: " +  codeUnite);       

    let qr = `INSERT INTO nomstructure (region,nomStructure,typeEntite,codeOrganisme) 
               values('${region}','${nomStructure}','${typeEntite}',${codeOrganisme})`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data nomStructure created',
                    data: result
                });
    }); 


});


// createListesRGCNomStructure
    
router.get('/createListesRGCNomStructure',(req, res) => {    

  console.info(`[post]: createListesRGCNomStructure`);

  
  let codeOrganisme = req.query.codeOrganisme; 
  let typeEntite = Apostrophe(req.query.typeEntite);
  let region =  Apostrophe(req.query.region);
  let nomPrenomRGC = Apostrophe(req.query.nomPrenomRGC); 
  let mailRGC = Apostrophe(req.query.mailRGC); 
  let nomStructure = Apostrophe(req.query.nomStructure);


  // console.log("  codeSitePhysique: " +  codeSitePhysique);  

  // console.log("  codeUnite: " +  codeUnite);       

    let qr = `INSERT INTO listesrgcnomstructure (codeOrganisme,typeEntite,region,
                              nomPrenomRGC,mailRGC,nomStructure)           
                values(${codeOrganisme},'${typeEntite}','${region}','${nomPrenomRGC}','${mailRGC}','${nomStructure}')`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data listesrgcnomstructure created',
                    data: result
                });
    }); 


});






// getListesRGC

router.get('/getListesRGC', (request: Request, response: Response) => {

  console.info(`[get]: getListesRGC `);    

  let query = ` SELECT * FROM listesrgc`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of listesrgc : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of listesrgc : no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of listesrgc ${result} created`,
          data: result
      })      
  })
});



// getNomStructure

router.get('/getNomStructure', (request: Request, response: Response) => {

  console.info(`[get]: getListesRGC `);    

  let query = ` SELECT * FROM nomstructure`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of nomstructure : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of nomstructure : no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of nomstructure ${result} created`,
          data: result
      })      
  })
});



//getRecherche



// getListesRgcNomStructure

router.get('/getListesRgcNomStructure', (request: Request, response: Response) => {

  console.info(`[get]: getListesRgcNomStructure `);    

  let query = ` SELECT * FROM listesrgcnomstructure`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of listesrgcnomstructure : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of listesrgcnomstructure : no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of listesrgcnomstructure ${result} created`,
          data: result
      })      
  })
});






export { router as operationExcel5Routes };
