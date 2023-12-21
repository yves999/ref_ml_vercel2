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

  console.info(`[get]: getRecherche`);

    let query = ` SELECT * FROM commentaire`; 

    console.log( 'query: ',query);


    database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
        console.error(`[database]: on getting all fields of indicateurs : ${error}`);
        }
        if (result.length == 0) {
        console.warn(`[database]: on getting all fields of indicateurs: no data retrieved`);
        }


       console.log('data: ', result)

        response.send({
            message: `all fields of indicateurs ${result} created`,
            data: result
        })

    })

});



export { router as commentaire2Routes };


