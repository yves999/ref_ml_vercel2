import { NatureDeLaRencontreInfomation } from '@sharedModels/natureDeLaRencontre.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// allFieldsNatureDeLaRencontre

router.get('/allFieldsNatureDeLaRencontre', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsNatureDeLaRencontre `);


  let query = ` SELECT DISTINCT nom FROM naturedelarencontre order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of naturedelarencontre : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of naturedelarencontre: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of naturedelarencontre ${result} created`,
      data: result
    })



  })
});




//  compteur Activity Create 

router.get('/allFieldsNatureDeLaRencontre_2', (req: Request , res: Response) => {


  let ActivityCreate =  req.query.ActivityCreate;

  let qr = `SELECT COUNT(*) AS Compteur FROM naturedelarencontre WHERE nom = '${ActivityCreate}'`
  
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





// router.get('/allFieldsNatureDeLaRencontre_2/:ActivityCreate', (req, res) => {



// router.get('/allFieldsNatureDeLaRencontre_2/:ActivityCreate', (req, res) => {


//       let ActivityCreate = req.params.ActivityCreate;

//       let qr = `SELECT COUNT(*) AS Compteur FROM naturedelarencontre WHERE nom = '${ActivityCreate}'`
      
//       console.log( 'qr: ',qr)

//           database.query(qr, (err, result) => {
            
//               if (err) {
//                   console.log(err, 'dberr');
//               }
                        
//               console.log( 'data: ',result)

//               // if (result.length > 0) {
            
//                   res.send({
//                       messages: 'compteur',
//                       data:  result
              
//                   });
//               // }
            

//           });

//  });






// create data Nature_de_la_rencontre

router.post('/', (request: Request, response: Response) => {

  console.info(`[post]: NatureDeLaRencontre`);

  // //console.log('postdata');

  // console.log(req.body, 'createdata');

  // let Nom = request.body['selectedActivity'];
  
  

  let insertQuery = `INSERT INTO naturedelarencontre (nom) values('${request.body['selectedActivity']}')`;

   console.log('qr: ',insertQuery)

      database.query(insertQuery, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on posting contact-partenaire error: ${error}`);
        }
      });

      let lastContactIdQuery = `SELECT LAST_INSERT_ID();`

        database.query(lastContactIdQuery, (error: QueryError, result: RowDataPacket) => {
          if (error) {
            console.error(`[database]: on getting lastContactId error: ${error}`);
          }

          console.log( 'data: ',result)

          // Transform the output
          //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdContactId': '56' }
          // let transformedInfo: NatureDeLaRencontreInfomation = {
          //   NatureDeLaRencontreId: Number(result[0]['LAST_INSERT_ID()'])
          // }

          response.send({
            message: `naturedelarencontre ${result} created`,
            //  data: transformedInfo
            data: result
          })
        });

 });



 
// DELETE Nature_de_la_rencontre 

 router.delete('/allFieldsNatureDeLaRencontre_3/:activite', (req: Request, res: Response) => { 


    console.info(`[delete]: NatureDeLaRencontre`);

  
   
    // router.delete('/:contactId', (request: Request, response: Response) => {

      let activite= req.params.activite;

      console.log ('activite: ', activite)

      let qr = `DELETE FROM naturedelarencontre  WHERE nom = '${activite}'`;

      console.log('qr: ',qr);

      database.query(qr, (err, result) => {
    
            if (err) { console.log(err); }
    
            res.send({
                message: 'naturedelarencontre deleted',
            });
      }); 
  });




// UPDATE Nature_de_la_rencontre data

router.put('/allFieldsNatureDeLaRencontre_4/:oldName', (req, res) => { 

    
  // let Nom = req.body['selectedActivity'];
  // // let newName = req.body['selectedActivity'];
  // let newName = req.body['selectedActivity'];

  
  let oldName = req.params.oldName;

  console.log ( 'oldName: ' , oldName)

  
  let Nom = req.body['selectedActivity'];
  
  console.log ( 'Nom: ' , Nom)

 
  let qr = `UPDATE naturedelarencontre SET nom = '${Nom}'      
             WHERE nom = '${oldName}'`;	
 
   console.log ( 'qr: ' , qr)

  database.query(qr, (err, result) => {
 
         if (err) { console.log(err); }
 
         res.send({
             message: 'naturedelarencontre updated',
         });
  });
 
});


// updateData2 

router.put('/updateData2/:oldName', (req, res) => { 

    
 

  
  let oldName = req.params.oldName;

  console.log ( 'oldName: ' , oldName)

  
  let Nom = req.body['selectedActivity'];
  
  console.log ( 'Nom: ' , Nom)

 
  let qr = `UPDATE suivi SET nature = '${Nom}'      
             WHERE nature = '${oldName}'`;	
 
   console.log ( 'qr: ' , qr)

  database.query(qr, (err, result) => {
 
         if (err) { console.log(err); }
 
         res.send({
             message: 'naturedelarencontre updated',
         });
  });
 
});





// delete2 

router.put('/delete2/:oldName', (req, res) => { 

    
  let oldName = req.params.oldName;

  console.log ( 'oldName: ' , oldName)

  
  let Nom = req.body['selectedActivity'];
  
  console.log ( 'Nom: ' , Nom)

 
  let qr = `UPDATE suivi SET nature = ''      
             WHERE nature = '${oldName}'`;	
 
   console.log ( 'qr: ' , qr)

  database.query(qr, (err, result) => {
 
         if (err) { console.log(err); }
 
         res.send({
             message: 'naturedelarencontre updated',
         });
  });
 
});

router.get('/allFieldsNatureDeLaRencontre', (request: Request, response: Response) => {

  console.info(`[get]: allNatureDeLaRencontre `);


  let query = ` SELECT DISTINCT nom FROM naturedelarencontre order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of naturedelarencontre  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of naturedelarencontre: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of naturedelarencontre ${result} created`,
      data: result
    })

  })

});


// getRecherche

router.get('/getRecherche', (request: Request, response: Response) => {

  
  console.info(`[get]: getRecherche }`);


  let query = `SELECT * FROM naturedelarencontre order by nom`

   console.log( 'query: ',query )

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of naturedelarencontre error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of naturedelarencontre: no data retrieved`);
      }

      response.send({
        message: `all fields of naturedelarencontre`,
        data: result,
      })
      console.log(`data: `, result);
    })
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

export { router as natureDeLaRencontreRoutes };