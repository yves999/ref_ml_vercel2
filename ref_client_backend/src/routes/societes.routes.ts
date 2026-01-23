import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

import {
  Arborescence,
  Famille,
  FamilleSociete,
  SocietesParId
} from '@sharedModels/societe.models'


let router: Router = express.Router({ mergeParams: true });

router.get('/societesParFamille', (_: Request, response: Response) => {

  console.info('[get]: societesParFamille');

  let query = `
    SELECT id AS societeId, societe, famille
    FROM Indicateurs
    ORDER BY famille, societe;
  `;

    database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting societesParFamille error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting societesParFamille warning: no data retrieved`);
    }

    let newArborescenceData = reorganizeArborescenceData(result);

    response.send({
      message: 'Get societesParFamille',
      data:  newArborescenceData.familleList,
    })
  })
})

function reorganizeArborescenceData(
  oldArborescenceData: RowDataPacket): Arborescence {
  let newArborescenceData: Arborescence = {
    familleList: []
  };
  oldArborescenceData.forEach((familleSociete: FamilleSociete) => {
    let currentFamilles: Famille[] = newArborescenceData.familleList.filter(
      (famille: Famille) => {
        return famille.name == familleSociete.famille;
    });

    // If the famille doesn't exist yes, push it to the list
    if (currentFamilles.length == 0) {
      let newFamille: Famille = {
        name: familleSociete.famille,
        id: Infinity,
        children: [],
      }
      newArborescenceData.familleList.push(newFamille);
    }
    // If it exists or not add the children to its family
    let currentFamille: Famille = newArborescenceData.familleList.filter(
      (famille: Famille) => {
        return famille.name == familleSociete.famille;
    })[0]
    currentFamille.children!.push({
      id: familleSociete.societeId,
      name: familleSociete.societe
    });
  });

  return newArborescenceData;
}

router.get('/societesParId', (_: Request, response: Response) => {

  console.info('[get]: societesParId');

  let query = `
    SELECT id AS societeId, societe, famille,messageActu,dateActu
    FROM Indicateurs
    ORDER BY id;
  `;

    database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting societesParId error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting societesParId warning: no data retrieved`);
    }

    let transformedResult: SocietesParId = {};
    result.forEach((familleSociete: FamilleSociete) => {
      // transformedResult[familleSociete.societeId] = {
      //   famille: familleSociete.famille,
      //   name: familleSociete.societe
      // }


       transformedResult[familleSociete.societeId] = {
        famille: familleSociete.famille,
        name: familleSociete.societe,
        dateActuEdit: familleSociete.dateActu,
        messageActuEdit: familleSociete.messageActu

      }      



    });

    response.send({
      message: 'Get societesParId',
      data:  transformedResult,
    })
  })
})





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





export { router as societesRoutes };