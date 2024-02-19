

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { blob } from 'stream/consumers';
import { database } from '../databaseConnection';
import {Blob} from 'buffer';
import {File} from '@web-std/file';

import * as fs from 'fs';
import { fileURLToPath } from 'url';

// import multer from 'multer';

// import {readFileSync} from 'file-system';








// import Blob from 'cross-blob';

let router: Router = express.Router({ mergeParams: true });

// const load  = "C:/uploads";

// const load  = "C:\\";

// const load  = "C:\\uploads";

// const load  = "C:/uploads";



// const load  = "ref_client_frontend/uploads";



// const load  = "C:\\Users\\iylo9390\\Angular\\ref_client_michael\\ref_client_frontend\\src\\assets";


// const load  = "C:/Users/iylo9390/Angular/ref_client_michael/ref_client_frontend/src/assets/commentaire";


// const load  = "assets/../../ref_client_frontend/src/assets";

// const load  = "assets/../../ref_client_frontend/src/assets/commentaire";

// const load  = "src/assets/..";

// const load  = "src/assets/../../../ref_client_frontend/src/assets/commentaire";

// const load  = "src/assets/../../../ref_client_frontend/src/assets";

// const load  = "src/../../ref_client_frontend/src/assets";

// const load  = "ref_client_backend/REF_CLIENT_MICHAEL/ref_client_frontend/src/assets";

// const load  = "ref_client_backend/../ref_client_frontend/src/assets";

//  const load  = "src/..";

// const load  = "ref_client_backend";

// href ="/assets/Manuel_Ref_Client_Web.pdf"


// const load  = "src/../../ref_client_frontend/src/assets/commentaire";

 const load  = "src";

//  let  pieceJointe = new Blob([ 'world'], {type: 'text/plain'});


let file3 : any;






const today = new Date();
var an = today.getFullYear();
var mo = ('0' + (today.getMonth()+1)).slice(-2);
var jr = ('0' + today.getDate()     ).slice(-2);
var hr = ('0' + today.getHours()    ).slice(-2);
var mn = ('0' + today.getMinutes()  ).slice(-2);
var sc = ('0' + today.getSeconds()  ).slice(-2);
var ms = ('00' + today.getMilliseconds()  ).slice(-3)






const multer = require('multer');

// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });
// let uploadSingle = upload.single('file');

const upload = multer({ storage: multer.memoryStorage() });





// var storage = multer.diskStorage({
//       destination: (req: any, File: any, callback: (arg0: null, arg1: string) => void) => {
//         callback(null, load);
//       },
//       filename: (req: any, file: { originalname: string; mimetype: string | number; }, callback: (arg0: null, arg1: string) => void) => {
        
//         // callback(null,  Date.now() + '_' + file.originalname);

//         //    callback(null, file.originalname);

//         //    callback(null, an + mo + jr + hr + mn + "_" + file.originalname);

//           let     nomFichier=  an + mo + jr +  "_" + file.originalname;

//         //   let nomFichier=  file.originalname;

//            callback(null,  nomFichier);      

//       } 
//     });

//  var upload = multer({storage: storage});

 
 


//  router.post('/upload/Data/', upload.single('file'),(req: Request, res: Response) => {

     


//         console.log(`[post]: uploadDataFile Réception d'un fichier`);       

// // 
//         // let file =upload.single('file');

//         // console.log ("file_upload: ",file);

//         console.log ("req.body: ", req.body);

//         // console.log ("file: ",'file');

//         // res.json('file')

//         // let file = req.file.buffer;
        
//  });


// let uploadSingle = upload.single('file');

 router.post('/upload/Data/',  upload.single('file'), (req: Request, res: Response) => {



    console.info(`[post]: uploadDataFile Réception d'un fichier`);

     

     file3 = req.file?.buffer ;

     console.log("file_buffer: ", file3);



        
 });






// createCommentaire

// createCommentaire (data: any): Observable<any> {

//     return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`, data);

//   } 


// router.post('/createCommentaire/:fileInput', (req, res) => {



// RG
 
// router.post('/createCommentaire', upload.single('file'), (req, res) => {

    

//     let identifiant = req.body['selectedIdentifiant'];
//     let nomIdentifiant = req.body['selectedNom'];
//     let prenomIdentifiant = req.body['selectedPrenom'];
//     let email = req.body['selectedEmail'];
//     let commentaire = req.body['selectedComment'];
//     let typeMimePieceJointe = req.body['selectedType'];
//     let choix  = req.body['selectedChoix'];
//     let famille = req.body['selectedFamille'];
//     let societe = req.body['selectedSociete'];

//     // Récupérer les informations du fichier uploadé
//     const nomPieceJointe = req.file.originalname;
//     const typeMimePieceJointe = req.file.mimetype;
//     const fileContent = req.file.buffer;

//     // Créer un objet Blob à partir du contenu binaire

//     const blob = new Blob([fileContent], { type: typeMimePieceJointe });
//     const bufferPromise = blob.arrayBuffer();

//     bufferPromise.then(buffer => {
//         const binaryContent = Buffer.from(buffer);
//         let binaryContentHexa = binaryContent.toString('hex');
//         console.log('pieceJointe2 en binaire: ',binaryContent); // Affiche le contenu binaire sous forme de Buffer

//         let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
//         values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
//         '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;

//         console.log( 'qr: ',qr)

//         database.query(qr, (err, result) => {
//             console.log('data: ', result);

//             res.send({
//                 message: 'data commentaire created',
//                 data: result
//             });
//         });

//     }).catch(error => {
//             console.error('Une erreur s\'est produite lors de la récupération du contenu binaire du Blob :', error);
//     });
// });

// router.post('/createCommentaire/:fileInput', (req, res) => {

// router.post('/createCommentaire',upload.single('file'), (req, res) => {

    
router.post('/createCommentaire', (req, res) => {

    

    console.info(`[post]: create data commentaire `);

      console.log( 'req.body: ',req.body);

      let identifiant = req.body['selectedIdentifiant'];

      let nomIdentifiant = req.body['selectedNom'];

      let prenomIdentifiant = req.body['selectedPrenom'];

      let email = req.body['selectedEmail'];

      let commentaire = req.body['selectedComment'];

      let typeMimePieceJointe = req.body['selectedType'];

      let choix  = req.body['selectedChoix'];  

      let famille = req.body['selectedFamille'];

      let societe = req.body['selectedSociete'];

      
      console.log( 'identifiant: ',identifiant);

      console.log( 'nomIdentifiant: ',nomIdentifiant);

      console.log( 'prenomIdentifiant: ',prenomIdentifiant);

      console.log( 'commentaire: ',commentaire);    

      console.log( 'typeMimePieceJointe: ', typeMimePieceJointe);  

      console.log( 'choix: ', choix);             

      console.log( 'famille: ', famille);

      console.log( 'societe: ', societe);




let i = 0;
let j = 0;                

let uniteCible = '';
let repertoireCible = '';
let nomPieceJointe = '';

if (choix) {

        while ( choix[i] !== "\\" ) {
            uniteCible = uniteCible + choix[i];
            i++;
        }
    
        console.log("uniteCible: " + uniteCible); 
    
        j = i + 1;
    
        while (choix[j] !== '\\') {
            repertoireCible = repertoireCible + choix[j];
            j++;
        }
    
        console.log("repertoireCible: " + repertoireCible);   



        for (let l = j + 1; l < choix.length; l++ ) {
            nomPieceJointe = nomPieceJointe + choix[l];
        }

        // nomPieceJointe =  an + mo + jr + hr + mn + "_" + nomPieceJointe;

        nomPieceJointe =  an + mo + jr + "_" + nomPieceJointe;

        console.log("nomPieceJointe: " + nomPieceJointe); 
        
}



// let pieceJointe = req.file?.buffer ;

// file2

// let pieceJointe = file3 ;

console.log("pieceJointe: ", file3);
let binaryContentHexa = file3.toString('hex');

     let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
        values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
        '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;
                            
        console.log( 'qr: ',qr)

        database.query(qr, (err, result) => {
                            
            // //console.log('Result:', result)
                            
            console.log('data: ', result);
                                
            res.send({
                        message: 'data commentaire created',
                        data: result
                    });
        });

     
 
 });



// const filePath = "src/" + nomPieceJointe;


// console.log("filePath: ", filePath );

//  text/plain ,  application/msword et application/vnd.ms-excel

// if ((typeMimePieceJointe === "text/plain") || (typeMimePieceJointe === "application/msword") ||
//     (typeMimePieceJointe === "application/vnd.ms-excel")) {



 // Lecture du contenu du fichier
//   fs.readFile(filePath, (err, data) => {

//         if (err) {
//             console.error('Erreur lors de la lecture du fichier :', err);
//             return;
//         }

//         // Création de l'objet File
//         const file = new File([data], filePath, { type: typeMimePieceJointe });

//         // Vous pouvez maintenant utiliser 'file' comme un objet File contenant le contenu du fichier
//         console.log('Fichier créé :', file);


//             //  const file = new File(['hello', ' ', 'world'], 'hello_world.txt', {type: 'text/plain'});         

            
//             console.log("file: ", file);
            

            

            

//           file.arrayBuffer().then((arrayBuffer) => {
//                         const  pieceJointe = new Blob([new Uint8Array(arrayBuffer)], {type: file.type });
//                         console.log("pieceJointe2: ", pieceJointe);


//                     const bufferPromise = pieceJointe.arrayBuffer();

//                     bufferPromise.then(buffer => {
//                         const binaryContent = Buffer.from(buffer);
//                         let binaryContentHexa = binaryContent.toString('hex');
//                         console.log('pieceJointe2 en binaire: ',binaryContent); // Affiche le contenu binaire sous forme de Buffer


//                         let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
//                         values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
//                         '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;
                    
//                         console.log( 'qr: ',qr)                        

//                         database.query(qr, (err, result) => {
                    
//                             // //console.log('Result:', result)

//                             if (err) { console.log ("err2: " , err); }
                    
//                             console.log('data: ', result);
                    
//                             res.send({
//                                 message: 'data commentaire created',
//                                 data: result
//                             });
//                         });

//                     }).catch(error => {
//                             console.error('Une erreur s\'est produite lors de la récupération du contenu binaire du Blob :', error);
//                     });

//            });   
                
    


// application/vnd.openxmlformats-officedocument.presentationml.presentation

    // if (typeMimePieceJointe === "application/vnd.openxmlformats-officedocument.presentationml.presentation") 
    // {



    //     // Lecture du contenu du fichier
    //     fs.readFile(filePath, (err, data) => {

    //         if (err) {
    //             console.error('Erreur lors de la lecture du fichier :', err);
    //             return;
    //         }

    //         // Création de l'objet File
    //         const file = new File([data], filePath, {type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });

    //         // Vous pouvez maintenant utiliser 'file' comme un objet File contenant le contenu du fichier
    //         console.log('Fichier créé :', file);


    //             //  const file = new File(['hello', ' ', 'world'], 'hello_world.txt', {type: 'text/plain'});         

                
    //             console.log("file: ", file);
                

    //             file.arrayBuffer().then((arrayBuffer) => {
    //                         const  pieceJointe = new Blob([new Uint8Array(arrayBuffer)], {type: file.type });
    //                         console.log("pieceJointe2: ", pieceJointe);
                    



    //                     const bufferPromise = pieceJointe.arrayBuffer();

    //                     bufferPromise.then(buffer => {
    //                         const binaryContent = Buffer.from(buffer);
    //                         let binaryContentHexa = binaryContent.toString('hex');
    //                         console.log('pieceJointe2 en binaire: ',binaryContent); // Affiche le contenu binaire sous forme de Buffer



    //                         let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
    //                         values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
    //                         '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;
                        
    //                         console.log( 'qr: ',qr)

    //                         database.query(qr, (err, result) => {
                        
    //                             // //console.log('Result:', result)
                        
    //                             console.log('data: ', result);
                        
    //                             res.send({
    //                                 message: 'data commentaire created',
    //                                 data: result
    //                             });
    //                         });

    //                     }).catch(error => {
    //                             console.error('Une erreur s\'est produite lors de la récupération du contenu binaire du Blob :', error);
    //                     });

    //     });   
                    
    //  });
    // }
               

    // application/pdf

    
    // if (typeMimePieceJointe === "application/pdf") 
    // {



    //     // Lecture du contenu du fichier
    //     const fileContent = fs.readFileSync(filePath, 'binary');
       

    //         // Création de l'objet File
    //         // Création de l'objet File
    //         const file = new File([fileContent], filePath, { type: 'application/pdf' });
           
    //         // Vous pouvez maintenant utiliser 'file' comme un objet File contenant le contenu du fichier
    //         console.log('Fichier créé :', file);


    //             //  const file = new File(['hello', ' ', 'world'], 'hello_world.txt', {type: 'text/plain'});         

                
    //             console.log("file: ", file);
                

    //             file.arrayBuffer().then((arrayBuffer) => {
    //                         const  pieceJointe = new Blob([new Uint8Array(arrayBuffer)], {type: file.type });
    //                         console.log("pieceJointe2: ", pieceJointe);
                    



    //                     const bufferPromise = pieceJointe.arrayBuffer();

    //                     bufferPromise.then(buffer => {
    //                         const binaryContent = Buffer.from(buffer);
    //                         let binaryContentHexa = binaryContent.toString('hex');
    //                         console.log('pieceJointe2 en binaire: ',binaryContent); // Affiche le contenu binaire sous forme de Buffer



    //                         let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
    //                         values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
    //                         '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;
                        
    //                         console.log( 'qr: ',qr)

    //                         database.query(qr, (err, result) => {
                        
    //                             // //console.log('Result:', result)
                        
    //                             console.log('data: ', result);
                        
    //                             res.send({
    //                                 message: 'data commentaire created',
    //                                 data: result
    //                             });
    //                         });

    //                     }).catch(error => {
    //                             console.error('Une erreur s\'est produite lors de la récupération du contenu binaire du Blob :', error);
    //                     });

          
                    
    //  });
    // }
               



 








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
  






    
    








export { router as commentaireRoutes };
  





