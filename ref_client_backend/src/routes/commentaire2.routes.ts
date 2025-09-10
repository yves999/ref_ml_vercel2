import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });



// import express, { Request, Response, Router } from 'express';
// import { QueryError, RowDataPacket } from 'mysql2';
// import { database } from '../databaseConnection';

// let router: Router = express.Router({ mergeParams: true });



// getRecherche

router.get('/getRecherche', (request: Request, response: Response) => {

  // console.info(`[get]: getRecherche`);

    // let query = ` SELECT * FROM commentaire`; 

    let query = ` SELECT  id,nomIdentifiant,prenomIdentifiant,famille,societe,
                          dateIdentifiant,commentaire,nomPieceJointe,reponse,dateIdentifiant2,
                          nomIdentifiant2,prenomIdentifiant2
                           FROM commentaire `; 

    // console.log( 'query: ',query);


    database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
        // console.error(`[database]: on getting all fields of indicateurs : ${error}`);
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



router.delete('/:delId', (request: Request, response: Response) => {

    let delId: string = request.params.delId;
  
    console.info(`[delete]: commentaire2 ${delId}`);
  
    let query = `
      DELETE
      FROM commentaire
      WHERE id = ${delId};
    `;


  //   let query = `
  //   DELETE
  //            FROM commentaire
  //         WHERE id = ${delId}
  //   UNION
  //   DELETE
  //            FROM commentairepj
  //         WHERE idCommentaire = ${delId}
  // `;


    // console.log(`query: `, query);
  
    database.query(query, (error: QueryError, _: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on deleting ${delId} error: ${error}`);
      }
      response.send({
        message: `commentaire2 ${delId} deleted`,
      })
    });
  });

  // deleteCommentaire2Pj

  
router.delete('/deleteCommentaire2Pj/:delId', (request: Request, response: Response) => {

  let delId: string = request.params.delId;

  console.info(`[delete]: commentaire2 ${delId}`);

  let query = `
    DELETE
          FROM commentairepj
           WHERE idCommentaire = ${delId}
  `;

  // console.log(`query: `, query);

      database.query(query, (error: QueryError, _: RowDataPacket) => {
            if (error) {
              console.error(`[database]: on deleting ${delId} error: ${error}`);
            }
            response.send({
              message: `commentaire2 ${delId} deleted`,
            })
      });
      
});


  // getRechercheNbFichesComNonTraitee

router.get('/getRechercheNbFichesComNonTraitee', (request: Request, response: Response) => {

    console.info(`[get]: getRechercheNbFichesCommNonTraitee`);
  
      let query = ` SELECT count(*) as compteur FROM commentaire where dateIdentifiant2 is null `; 
  
      // console.log( 'query: ',query);
  
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
          if (error) {
        //   console.error(`[database]: on getting all fields of indicateurs : ${error}`);
          }
          if (result.length == 0) {
        //   console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
          }
  
  
        //  console.log('data: ', result)
  
          response.send({
              message: `all fields of indicateurs ${result} created`,
              data: result
          })
  
      })
  
  });
  

// getRecherche

router.get('/getRecherche', (request: Request, response: Response) => {    
  
  console.info(`[get]: getRecherche `);
    
 let query = `SELECT * FROM commentaire ORDER BY dateIdentifiant,nomIdentifiant,prenomIdentifiant`     
    
    console.log( 'query: ',query )

      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          console.error(`[database]: on getting all fields of commentaire error: ${error}`);
        }
        if (result.length == 0) {
          console.warn(`[database]: on getting all fields of commentaire }: no data retrieved`);
        }

        response.send({
          message: `all fields of commentaire `,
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



export { router as commentaire2Routes };


