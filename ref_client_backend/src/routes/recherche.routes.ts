
import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });

router.get('/:indCible', (request: Request, response: Response) => {

  let indCible: string = request.params.indCible;

  console.info(`[get]: allFieldsOfRecherche ${indCible}`);


//Recherche des "contrat/convention"  à l'aide des champs suivants:
// nom, prénom, mail,  présentation du partenaire, présentation du contrat de service" et contrat/convention




  let query = `
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, 'Contacts Partenaires' AS Onglet
      FROM indicateurs,contactspartenaires WHERE 
        indicateurs.id = contactspartenaires.indicateurId AND
        (contactspartenaires.nom LIKE '%${indCible}%'  OR
        contactspartenaires.prenom  LIKE '%${indCible}%' OR 
        contactspartenaires.email LIKE '%${indCible}%') 
    UNION
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, 'Contacts DGA-Tech/DG' AS Onglet
      FROM indicateurs,contactsdsidg WHERE 
        indicateurs.id = contactsdsidg.indicateurId AND
        (contactsdsidg.nom LIKE '%${indCible}%'  OR
        contactsdsidg.prenom  LIKE '%${indCible}%' OR 
        contactsdsidg.email LIKE '%${indCible}%') 
    UNION
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, 'Partenaire' AS Onglet
      FROM indicateurs WHERE 
        indicateurs.presentationDuClient LIKE '%${indCible}%'  OR
        indicateurs.interetASuivreLeClient  LIKE '%${indCible}%' OR 
        indicateurs.societe LIKE '%${indCible}%' 
    UNION
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, 'Contrats signés' AS Onglet
      FROM indicateurs,contratsigneclient WHERE
        indicateurs.id = contratsigneclient.indicateurId AND
        contratsigneclient.typeEngagement LIKE '%${indCible}%'
    UNION
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, 'Synthèse des services' AS Onglet
      FROM indicateurs,syntheseservices WHERE
        indicateurs.id = syntheseservices.indicateurId AND
        syntheseservices.flux LIKE '%${indCible}%' 
    UNION
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, 'Suivi de la relation partenariale' AS Onglet
       FROM indicateurs,suivi WHERE
            indicateurs.id = suivi.indicateurId AND
            suivi.nature LIKE '%${indCible}%' 
    UNION
    SELECT  DISTINCT indicateurs.id, indicateurs.famille, indicateurs.societe, ' Suivi des actions' AS Onglet
       FROM indicateurs,suiviactions WHERE
            indicateurs.id = suiviactions.indicateurId AND
            suiviactions.origine LIKE '%${indCible}%'                  
    `;

  

    // let qr = `select Famille_Archive from indicateur where Societe = '${indicateurCible}'`;
    
    console.log( 'query: ',query )

    database.query(query, (error: QueryError, result: RowDataPacket) => {
      if (error) {
        console.error(`[database]: on getting all fields of recherche  error: ${error}`);
      }
      if (result.length == 0) {
        console.warn(`[database]: on getting all fields of recherche : no data retrieved`);
      }

      response.send({
        message: `all fields of recherche `,
        data: result,
      })
      console.log(`data: `, result);

    });

})



export { router as rechercheRoutes };
