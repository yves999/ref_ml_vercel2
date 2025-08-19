import { CreatedContactPartenaireOutput } from '@sharedModels/contactPartenaire.models';
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/contactsOfSociete/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: contactsPartenairesOfSociete ${societeId}`);

  let query = `
    SELECT *
    FROM ContactsPartenaires
    WHERE indicateurId = ${societeId};
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting contacts-partenaires of societe ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting contacts-partenaires of societe ${societeId}: no data retrieved`);
    }
    response.send({
      message: `contacts-partenaires of societe ${societeId}`,
      data: result,
    })
  })
});





router.get('/contactsOfSocieteAsc/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

   console.info(`[get]: contactsPartenairesOfSociete ${societeId}`);

  let query = `
    SELECT *
    FROM ContactsPartenaires
    WHERE indicateurId = ${societeId} ORDER BY nom;
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting ContactsPartenaires of societe ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting ContactsPartenaires of societe ${societeId}: no data retrieved`);
    }
    response.send({
      message: `ContactsPartenaires of societe ${societeId}`,
      data: result,
    })
  })
})


router.get('/contactsOfSocieteDesc/:societeId', (request: Request, response: Response) => {

  let societeId: string = request.params.societeId;

  console.info(`[get]: contactsPartenairesOfSociete ${societeId}`);

  let query = `
    SELECT *
    FROM ContactsPartenaires
    WHERE indicateurId = ${societeId} ORDER BY nom DESC;
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting ContactsPartenaires of societe ${societeId} error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting ContactsPartenaires of societe ${societeId}: no data retrieved`);
    }
    response.send({
      message: `ContactsPartenaires of societe ${societeId}`,
      data: result,
    })
  })
})





router.delete('/:contactId', (request: Request, response: Response) => {

  let contactId: string = request.params.contactId;

  console.info(`[delete]: contact-partenaire ${contactId}`);

  let query = `
    DELETE
    FROM ContactsPartenaires
    WHERE id = ${contactId};
  `;

  database.query(query, (error: QueryError, _: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on deleting ${contactId} error: ${error}`);
    }
    response.send({
      message: `contact-partenaire ${contactId} deleted`,
    })
  });
});

router.put('/:contactId', (request: Request, response: Response) => {

  let contactId: string = request.params['contactId'];

  console.info(`[put]: contact-partenaire ${contactId}`);

  let query = `
  UPDATE ContactsPartenaires
  SET
    nom = '${request.body['nom']}',
    prenom = '${request.body['prenom']}',
    fonction = '${request.body['fonction']}',
    direction = '${request.body['direction']}',
    email = '${request.body['email']}',
    envoiCommunication = '${request.body['envoiCommunication']}',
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
      message: `contact-partenaire ${contactId} updated`,
    })
  });
});

router.post('/', (request: Request, response: Response) => {

  console.info(`[post]: contact-partenaire`);

  let insertQuery = `
    INSERT INTO ContactsPartenaires
      (
        nom,
        prenom,
        fonction,
        direction,
        email,
        envoiCommunication,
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
        '${request.body['envoiCommunication']}',
        '${request.body['telephoneMobile']}',
        '${request.body['telephoneFixe']}',
        '${request.body['probleme']}',
         ${request.body['indicateurId']}
      );
  `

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

    // Transform the output
    //  [ { 'LAST_INSERT_ID()': 56 } ] => {'createdContactId': '56' }
    let transformedInfo: CreatedContactPartenaireOutput = {
      createdContactId: Number(result[0]['LAST_INSERT_ID()'])
    }

    response.send({
      message: `contact-partenaire ${result} created`,
      data: transformedInfo
    })
  });

});

//allFieldsCommunicationDISI

router.get('/allFieldsCommunicationDISI', (request: Request, response: Response) => {

  console.info(`[get]: allFieldsCommunicationDISI `);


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

    // let query = ` SELECT * FROM contactspartenaires WHERE indicateurId = ${societeId}`;
        
      let query = `SELECT nom,prenom,fonction,famille,societe,direction,email,telephoneMobile,telephoneFixe,probleme,envoiCommunication 
        FROM indicateurs,contactspartenaires
        WHERE indicateurs.id = contactspartenaires.indicateurId  AND  indicateurId = ${societeId} 
        ORDER BY famille,societe,nom,prenom `


    console.log( 'query: ',query )

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of contactspartenaires ${societeId} error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of contactspartenaires ${societeId}: no data retrieved`);
      }

      response.send({
        message: `all fields of contactspartenaires ${societeId}`,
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
      messageActu = 'La dernière mise à jour a eu lieu dans l"onglet "Contacts partenaires"'
    WHERE
      id = ${request.params['societeId']};
    `
  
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





export { router as contactsPartenairesRoutes };
