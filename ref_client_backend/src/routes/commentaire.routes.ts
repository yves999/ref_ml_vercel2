

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


// createCommentaire

// createCommentaire (data: any): Observable<any> {

//     return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`, data);

//   } 



router.post('/createCommentaire', (req, res) => {

    console.info(`[post]: create data commentaire `);
  
    // console.log(req.body, 'createdata');

      let identifiant = req.body['selectedIdentifiant'];

      let nomIdentifiant = req.body['selectedNom'];

      let prenomIdentifiant = req.body['selectedPrenom'];

      let email = req.body['selectedEmail'];

      let commentaire = req.body['selectedComment'];

      let famille = req.body['selectedFamille'];

      let societe = req.body['selectedSociete'];


      console.log( 'identifiant: ',identifiant)

      console.log( 'nomIdentifiant: ',nomIdentifiant)

      console.log( 'prenomIdentifiant: ',prenomIdentifiant)

      console.log( 'commentaire: ',commentaire)

      console.log( 'famille: ',famille)

      console.log( 'societe: ',societe)


  

    let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,famille,societe)
           values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
           '${commentaire}', '${famille}', '${societe}')`;

    console.log( 'qr: ',qr)

    database.query(qr, (err, result) => {

        // //console.log('Result:', result)

        console.log('data: ', result);

        res.send({
            message: 'data indicateur created',
            data: result
        });
    });

});

//get Email

router.get('/getEmail', (req: Request , res: Response) => {

    console.info(`[get]: get Email `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select email from utilisateurs where identifiant = '${identifiantEdit}'`;
    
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


  //get Nom

router.get('/getNom', (req: Request , res: Response) => {

    console.info(`[get]: get Nom `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select nom from utilisateurs where identifiant = '${identifiantEdit}'`;
    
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

  
  //get Prenom

router.get('/getPrenom', (req: Request , res: Response) => {

    console.info(`[get]: get Prenom `);


    let identifiantEdit =  req.query.identifiantEdit;

    console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select prenom from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    console.log( 'qr: ',qr);
  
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


  //  uploadDataFile Réception d'un fichier


//   uploadDataFile(fichier: File): Observable<any> {
//     let formData = new FormData();
//     formData.append('file', fichier, fichier.name);

//     console.log (' fichier: ', fichier);

//     return this.http.post(`${this.baseURL}/backend/commentaire/upload/Data`, formData);

//   }




      // update data  Nature_de_la_rencontre
      
    //   updateData(data: any, oldName : string): Observable<any> {

    //     return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_4/${oldName}`, data);

    //   }

// UPDATE Nature_de_la_rencontre data

// router.put('/allFieldsNatureDeLaRencontre_4/:oldName', (req, res) => {     
    
//      let oldName = req.params.oldName;

// console.log ( 'oldName: ' , oldName)
  






 router.post('/upload/Data/:formData', (req: Request, res: Response) => {

    console.info(`[post]: uploadDataFile Réception d'un fichier`);



    const multer = require('multer');

    // const MIME_TYPES = {
    //   'image/jpg': 'jpg',
    //   'image/jpeg': 'jpg',
    //   'image/png': 'png'
    // };

    // console.log (' fichier.name: ', formData.name);



    
    // const storage = multer.diskStorage({
    //   destination: (req, file, callback) => {
    //     callback(null, 'images');
    //   },
    //   filename: (req, file, callback) => {
    //     const name = file.originalname.split(' ').join('_');
    //     const extension = MIME_TYPES[file.mimetype];
    //     callback(null, name + Date.now() + '.' + extension);
    //   }
    // });
    
    // module.exports = multer({storage: storage}).single('image');




    //  let choix = request.body['selectedChoix']; 
    //  console.log( 'choix: ', choix )

    // const multer = require('multer');

    // const path  = 'D:\\ToIP-datas\\uploaded';
    // const save  = 'D:\\ToIP-datas\\export';
    // const load  = 'D:\\ToIP-datas'; 

    

    // const storage = multer.diskStorage({
    //     destination: function (req: any, file: any, cb: (arg0: any, arg1: string) => any) {
    //         const dir = './uploads/';
    //         mkdirp(dir, err => cb(err, dir));
    //     },
    //     filename: function (req: any, file: { originalname: any; }, cb: (arg0: null, arg1: any) => void) {
    //         cb(null, file.originalname)
    //     }
    // });





                    // var storage =   multer.diskStorage({
                    //     destination: function (req: any, file: any, callback: (arg0: null, arg1: string) => void) {
                    //     callback(null, load);
                    //     }, // destination
                    //     filename: function (req: any, file: { originalname: any; }, callback: (arg0: null, arg1: any) => void) {
                    //     callback(null, file.originalname);
                    //     } // filename
                    // }); // storage

                    // var upload = multer({ storage : storage}).single('file');

                    // upload(req, res, async function(err: { code: string; errno: string; syscall: string; path: string; }) {
                    //     if (err) {
                    //     //   console.log(commonFunc.maintenant() + '\t[UPLOAD]\tRéception\tErreur : ' + err.code + ' (' + err.errno +
                    //     //   ') de l\'action [' + err.syscall + '] sur ' + err.path);
                    //     return res.send([-1, err]);
                    //     } // if

                    //     // fichier = path + '\\' + req.file.filename;
                    
                    //     // const fichier = load + '\\' + req.file.filename;

                    //     // console.log(commonFunc.maintenant() + '\t[UPLOAD]\tRéception\tRéception réussie du fichier ' + fichier);
                    //     return res.send([1]);
                    // }); // upload()




      

 });



     
    //  let identifiant = request.body['selectedIdentifiant']; 
    //  console.log( 'identifiant: ', identifiant )





        //   let formData = request.params.formData;

        //  console.log ( 'formData: ' , formData)


        //  let fichier = request.params.fichier;

        //  console.log ( 'fichier: ' , fichier)







//  router.post('/upload/Data/:formData', (request: Request, response: Response) => {

//       console.info(`[post]: uploadDataFile Réception d'un fichier`);

//       let formData = request.params.formData;

//       console.log ( 'formData: ' , formData)
  
  
//    });

export { router as commentaireRoutes };
  





