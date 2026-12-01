import { CreatedContactPartenaireOutput } from '@sharedModels/contactPartenaire.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from "mysql2";
import { database } from "../database";
// import { database } from "../databaseConnection";

let router: Router = express.Router({ mergeParams: true });

router.get('/contactsOfSociete/:societeId', (request: Request, response: Response) => {

    let societeId: string = request.params.societeId;
  
    console.info(`[get]: contacts-dsi-dg of societe ${societeId}`);
  
    let query = `
      SELECT *
      FROM ContactsDsiDg
      WHERE indicateurId = ${societeId};
    `;

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting contacts-dsi-dg of societe ${societeId} error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting contacts-dsi-dg of societe ${societeId}: no data retrieved`);
      }
      response.send({
        message: `contacts-dsi-dg of societe ${societeId}`,
        data: result,
      })
    })
})






router.get('/contactsOfSocieteAsc/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: contacts-dsi-dg of societe ${societeId}`);

  let query = `
    SELECT *
    FROM ContactsDsiDg
    WHERE indicateurId = ${societeId} ORDER BY nom;
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting contacts-dsi-dg of societe ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting contacts-dsi-dg of societe ${societeId}: no data retrieved`);
    }
    response.send({
      message: `contacts-dsi-dg of societe ${societeId}`,
      data: result,
    })
  })
})


router.get('/contactsOfSocieteDesc/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: contacts-dsi-dg of societe ${societeId}`);

  let query = `
    SELECT *
    FROM ContactsDsiDg
    WHERE indicateurId = ${societeId} ORDER BY nom DESC;
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting contacts-dsi-dg of societe ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting contacts-dsi-dg of societe ${societeId}: no data retrieved`);
    }
    response.send({
      message: `contacts-dsi-dg of societe ${societeId}`,
      data: result,
    })
  })
})








router.delete('/:contactId', (request: Request, response: Response) => {

  let contactId: string = request.params.contactId;

  console.info(`[delete]: contact-dsi-dg ${contactId}`);

  let query = `
    DELETE
    FROM ContactsDsiDg
    WHERE id = ${contactId};
  `;

  database.query(query, (error: QueryError, _: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on deleting ${contactId} error: ${error}`);
    }
    response.send({
      message: `contact-dsi-dg ${contactId} deleted`,
    })
  });
})

router.put('/:contactId', (request: Request, response: Response) => {

  let contactId: string = request.params['contactId'];

  console.info(`[put]: contact-dsi-dg ${contactId}`);

  let query = `
  UPDATE ContactsDsiDg
  SET
    nom = '${request.body['nom']}',
    prenom = '${request.body['prenom']}',
    fonction = '${request.body['fonction']}',
    direction = '${request.body['direction']}',
    email = '${request.body['email']}',
    abonnement = '${request.body['abonnement']}',
    telephoneMobile = '${request.body['telephoneMobile']}',
    telephoneFixe = '${request.body['telephoneFixe']}',
    probleme = '${request.body['probleme']}'
  WHERE
    id = ${request.params['contactId']};
  `
  console.log(`query: `, query);

  database.query(query, (error: QueryError, _: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on updating ${contactId} error: ${error}`);
    }
    response.send({
      message: `contact-dsi-dg ${contactId} updated`,
    })
  });
});



router.post('/', (request: Request, response: Response) => {

  console.info(`[post]: contact-dsi-dg`);

  let insertQuery = `
    INSERT INTO ContactsDsiDg
      (
        nom,
        prenom,
        fonction,
        direction,
        email,
        abonnement,
        telephoneMobile,
        telephoneFixe,
        probleme,
        indicateurId
      )
    VALUES
        (
          '${request.body['nom']}',
          '${request.body['prenom']}',
          '${request.body['fonction']}',
          '${request.body['direction']}',
          '${request.body['email']}',
          '${request.body['abonnement']}',          
          '${request.body['telephoneMobile']}',
          '${request.body['telephoneFixe']}',
          '${request.body['probleme']}',
           ${request.body['indicateurId']}
        );
  `

  database.query(insertQuery, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on posting contact-dsi-dg error: ${error}`);
    }
  });

  let lastContactIdQuery = `SELECT LAST_INSERT_ID();`

  database.query(lastContactIdQuery, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting lastContactId error: ${error}`);
    }

    // Transform the output
    //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdContactId': '56' }
    let transformedInfo: CreatedContactPartenaireOutput = {
      createdContactId: Number(result[0]['LAST_INSERT_ID()'])
    }

    response.send({
      message: ` contact-dsi-dg ${result} created`,
      data: transformedInfo
    })
  });

});

//Abonnement

router.get('/abonnement', (request: Request, response: Response) => {

  console.info(`[get]: abonnement `);


  let query = ` SELECT DISTINCT nom FROM communicationdisi order by nom`;

  //  console.log ('query: ', query);


  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all fields of communicationdisi  : ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all fields of communicationdisi: no data retrieved`);
    }


    // console.log('data: ', result)

    response.send({
      message: `all fields of communicationdisi ${result} created`,
      data: result
    })

  })

});

// getRecherche

router.get('/getRecherche/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: getRecherche ${societeId}`);



 let query = `SELECT nom,prenom,fonction,famille,societe,direction,email,abonnement,telephoneMobile,telephoneFixe,probleme 
          FROM indicateurs,contactsdsidg
          WHERE indicateurs.id = contactsdsidg.indicateurId  AND  indicateurId = ${societeId} 
          ORDER BY famille,societe,nom,prenom `


   console.log( 'query: ',query )

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of contactsdsidg ${societeId} error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of contactsdsidg ${societeId}: no data retrieved`);
      }

      response.send({
        message: `all fields of contactsdsidg ${societeId}`,
        data: result,
      })
      console.log(`data: `, result);
    })
});


  // updatePartenaireInfomation


      
   router.put('/updatePartenaireInfomation/:societeId', (request: Request, response: Response) => {

        let societeId = request.params['societeId'];

        console.info(`[put]: updatePartenaireInfomation ${societeId}`);


        let query = `
        UPDATE indicateurs
        SET
          dateActu = CURDATE(),
          messageActu = 'La dernière mise à jour a eu lieu dans l"onglet "Contacts DGA-Tech/DG"'
        WHERE
        id = ${request.params['societeId']};`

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



export { router as contactsDsiDgRoutes };
