

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });



// createArray
    
// router.post('/createArray',(req, res) => {    
  router.get('/createArray',(req, res) => {    

        console.info(`[post]: createArray`);

        let identArray = req.query.identArray; 

        let nameArray = req.query.nameArray; 

        console.log("  identArray: " +  identArray);  

        console.log("  nameArray: " +  nameArray);        


          let qr = `INSERT INTO array (ident,name) values('${identArray}','${nameArray}')`;
                              
          console.log( 'qr: ',qr)

          database.query(qr, (err, result) => {
                              
              console.log('err2:', err)
                              
              console.log('data: ', result);  
                                  
              res.send({
                          message: 'data createArraycreated',
                          data: result
                      });
          }); 
 

});



// createArray2
    

  router.get('/createArray2',(req, res) => {    

    console.info(`[post]: createArray2`);

    let identArray = req.query.identArray; 

    let nameArray = req.query.nameArray; 

    console.log("  identArray: " +  identArray);  

    console.log("  nameArray: " +  nameArray);        


      let qr = `INSERT INTO array2 (ident,name) values('${identArray}','${nameArray}')`;
                          
      console.log( 'qr: ',qr)

      database.query(qr, (err, result) => {
                          
          console.log('err2:', err)
                          
          console.log('data: ', result);  
                              
          res.send({
                      message: 'data createArray2created',
                      data: result
                  });
      }); 


});


// createArrayMerge
    

router.get('/createArrayMerge',(req, res) => {    

  console.info(`[post]: createArrayMerge`);

  let identArray = req.query.identArray; 

  let nameArray = req.query.nameArray; 

  console.log("  identArray: " +  identArray);  

  console.log("  nameArray: " +  nameArray);        


    let qr = `INSERT INTO arraymerge (ident,name) values('${identArray}','${nameArray}')`;
                        
    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {
                        
        console.log('err2:', err)
                        
        console.log('data: ', result);  
                            
        res.send({
                    message: 'data createArrayMergecreated',
                    data: result
                });
    }); 


});



// deleteArray

router.delete('/deleteArray', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteArray`); 

  let qr = `TRUNCATE TABLE array`;

  console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'array deleted',
          });
    });

});


// deleteArray2

router.delete('/deleteArray2', (req: Request, res: Response) => { 

   console.info(`[delete]: deleteArray2`); 

   let qr = `TRUNCATE TABLE array2`;

   console.log('qr: ',qr);

   database.query(qr, (err, result) => {
  
          if (err) { console.log(err); }
  
          res.send({
              message: 'array2 deleted',
          });
    });

});


// deleteArrayMerge

router.delete('/deleteArrayMerge', (req: Request, res: Response) => { 

  console.info(`[delete]: deleteArrayMerge`); 

  let qr = `TRUNCATE TABLE arraymerge`;

  console.log('qr: ',qr);

  database.query(qr, (err, result) => {
 
         if (err) { console.log(err); }
 
         res.send({
             message: 'arraymerge deleted',
         });
   });

});


// getAllArray

router.get('/getAllArray', (request: Request, response: Response) => {

  console.info(`[get]: getAllArray `);    

  let query = ` SELECT * FROM array`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of array : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of array: no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of array ${result} created`,
          data: result
      })      
  })
});



// getAllArray2

router.get('/getAllArray2', (request: Request, response: Response) => {

  console.info(`[get]: getAllArray2 `);    

  let query = ` SELECT * FROM array2`;

  console.log ('query: ', query);    

  database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
          console.error(`[database]: on getting all fields of array2 : ${error}`);
      }
      if (result.length == 0) {
          console.warn(`[database]: on getting all fields of array2: no data retrieved`);
      }      
      console.log('data: ', result)
      response.send({
          message: `all fields of array2 ${result} created`,
          data: result
      })      
  })
});



//getRecherche


router.get('/getRecherche', (request: Request, response: Response) => {

        console.info(`[get]: getRecherche`);   

        let query = `SELECT * FROM arraymerge order by ident `
    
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





export { router as operationExcelRoutes };
