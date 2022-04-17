import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from './databaseConnection';

interface NewArborescenceStructure {
  familleList: Famille[];
}

interface Famille {
  name: string,
  children: Societe[]
}

interface Societe {
  name: string
}

interface FamilleSociete {
  famille: string,
  societe: string
}

let router: Router = express.Router({ mergeParams: true });

router.get('/allContacts', (_: Request, response: Response) => {

  let query = `SELECT * FROM Contacts`;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting all contacts error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting all contacts warning: no data retrieved`);
    }
    response.send({
      message: 'Get all contacts',
      data: result,
    })
  })
})

router.get('/societesParFamille', (_: Request, response: Response) => {

  console.info('[get]: societesParFamille');

  let query = `SELECT famille, societe FROM Indicateurs ORDER BY famille, societe`;

    database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting data for arborescence error: ${error}`);
    }
    if (result.length == 0) {
      console.warn(`[database]: on getting for arborescence warning: no data retrieved`);
    }

    let newArborescenceData = reorganizeArborescenceData(result);

    response.send({
      message: 'Get data for arborescence',
      data:  newArborescenceData.familleList,
    })
  })
})


function reorganizeArborescenceData(
  oldArborescenceData: RowDataPacket): NewArborescenceStructure {
  let newArborescenceData: NewArborescenceStructure = {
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
        children: [],
      }
      newArborescenceData.familleList.push(newFamille);
    }
    // If it exists or not add the children to its family
    let currentFamille: Famille = newArborescenceData.familleList.filter(
      (famille: Famille) => {
        return famille.name == familleSociete.famille;
    })[0]
    currentFamille.children.push({ name: familleSociete.societe });
  });

  return newArborescenceData;
}

export { router as referentielRoutes };

