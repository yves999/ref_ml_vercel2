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

// const load  = "ref_client_frontend/uploads";
// const load  = "C:\\Users\\iylo9390\\Angular\\ref_client_michael\\ref_client_frontend\\src\\assets";
// const load  = "C:/Users/iylo9390/Angular/ref_client_michael/ref_client_frontend/src/assets/commentaire";
// const load  = "src/../../ref_client_frontend/src/assets";
// const load  = "ref_client_backend/REF_CLIENT_MICHAEL/ref_client_frontend/src/assets";
// const load  = "ref_client_backend/../ref_client_frontend/src/assets";
// const load  = "src/../../ref_client_frontend/src/assets/commentaire";
//  const load  = "src";
//  let  pieceJointe = new Blob([ 'world'], {type: 'text/plain'});
// let buffer: Buffer = Buffer.from("hello", "utf-8");
// let buffer: Buffer = null;


let file2 : any;
let file3 : any;
let file3Nom : any;
let file3Type : any;
let file4 : any;
let file4Nom : any;
let file4Type : any;

// let file3 : any = null;

let Chaine_T: string = "";

// let Chaine_T: string;

 // Place dans une chaine de caractères deux guillemets à la place d'une

//  function  Apostrophe(Chaine_T: any) {
    
//     let T2 = " ";

//      let I = 0;
//      let J = 0;

//     J = Chaine_T.length;
     
//     while (I < (J + 1)) {
//         if (Chaine_T.substr(I, 1) ===  "'") {
//               T2 = T2 + "'" + "'"
//         }
//         else {
//               T2 = T2 + Chaine_T.substr(I, 1)
//         }
//         I++         
//     }     
  
//         Chaine_T = T2.trim()

//         console.log (' Chaine_T: ', Chaine_T);
//   }


// deleteCommentairePj

router.delete('/deleteCommentairePj/:idCommentaire', (req: Request, res: Response) => { 


    console.info(`deleteCommentairePj`);

    let idCommentaire = req.params.idCommentaire;

      console.log ('idCommentairePj: ', idCommentaire)

      let qr = `DELETE FROM commentairepj  WHERE idCommentaire = '${idCommentaire}'`;

      // console.log('qr: ',qr);

      database.query(qr, (err, result) => {
    
            if (err) { console.log(err); }
    
            res.send({
                message: 'deleteCommentairePj',
            });
      });
 
  }); // deleteCommentairePj

 // getRecherchCommentaireIdPj

 router.get('/getRecherchCommentaireIdPj', (request: Request, response: Response) => {

    console.info(`[get]: getRecherchCommentaireIdPj`);   

    // let identifiantEdit =  req.query.identifiantEdit;

    let commentaireNomPj = request.query.commentaireNomPj; 

    let idCommentaire = request.query.idCommentaire; 

    // console.log("  commentaireNomPj: " +  commentaireNomPj);  

    // console.log("  idCommentaire: " +  idCommentaire);  
       
    let query = ` SELECT id FROM commentairepj                                               
                    WHERE idCommentaire = '${idCommentaire}' AND  nomPieceJointe = '${commentaireNomPj}'   ` 
      
      // console.log( 'query: ',query )
  
        database.query(query, (error: QueryError, result: RowDataPacket) => {

            if (error) {
              console.error(`[database]: on getting all fields of getRecherchCommentaireIdPj  error: ${error}`);
            }
            if (result.length === 0) {
              console.warn(`[database]: on getting all fields of getRecherchCommentaireIdPj : no data retrieved`);
            }
      
            response.send({
              message: `all fields of getRecherchCommentaireIdPj `,
              data: result,
            })
            // console.log(`data: `, result);
      
        });
  
 })  // getRecherchCommentaireIdPj

// allFieldsCommentairePj

// router.get('/allFieldsCommentairePj/:indCible', (request: Request, response: Response) => {

router.get('/allFieldsCommentairePj', (request: Request, response: Response) => {

    console.info(`[get]: allFieldsCommentairePj `);  

    // let indCible = request.params.indCible;

    let indCible = request.query.indCible;

    // console.log('indCible: ', indCible)   

    let query = ` SELECT nomPieceJointe FROM commentairepj WHERE idCommentaire = '${indCible}' order by nomPieceJointe`;    

    //  console.log ('query: ', query);


    database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
        // console.error(`[database]: on getting all fields of commentairepj : ${error}`);
        }
        if (result.length == 0) {
        // console.warn(`[database]: on getting all fields of commentairepj: no data retrieved`);
        }
        // console.log('data_allFieldsCommentairePj: ', result)

        response.send({
           message: `all fields of commentairepj  ${result} created`,
           data: result
        })
     })

});// allFieldsCommentairePj


// Apostrophe

// function Apostrophe (texte : any ) : string {

//     return texte.replace("'","''")
  
//   } // fonction


  
// fonction Apostrophe    

    function Apostrophe(texte: any): string {

       return String(texte).replace(/'/g, "''");

    } // fonction Apostrophe 
    


const today = new Date();
var an = today.getFullYear();
var mo = ('0' + (today.getMonth()+1)).slice(-2);
var jr = ('0' + today.getDate()     ).slice(-2);
var hr = ('0' + today.getHours()    ).slice(-2);
var mn = ('0' + today.getMinutes()  ).slice(-2);
var sc = ('0' + today.getSeconds()  ).slice(-2);
var ms = ('00' + today.getMilliseconds()  ).slice(-3);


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
        
//  });

 // getRecherchCommentaireIdPj

 router.get('/getRecherchCommentaireIdPj', (request: Request, response: Response) => {

    console.info(`[get]: getRecherchCommentaireIdPj`);   

    // let identifiantEdit =  req.query.identifiantEdit;

    let commentaireNomPj = request.query.commentaireNomPj; 
    let idCommentaire = request.query.idCommentaire; 

    // console.log("  commentaireNomPj: " +  commentaireNomPj);  
    // console.log("  idCommentaire: " +  idCommentaire);  
       
     let query = ` SELECT id FROM commentairepj                                               
                    WHERE idCommentaire = '${idCommentaire}' AND  nomPieceJointe = '${commentaireNomPj}'   ` 
      
      // console.log( 'query: ',query )
  
      database.query(query, (error: QueryError, result: RowDataPacket) => {
        if (error) {
          // console.error(`[database]: on getting all fields of getRecherchCommentaireIdPj  error: ${error}`);
        }
        if (result.length === 0) {
          // console.warn(`[database]: on getting all fields of getRecherchCommentaireIdPj : no data retrieved`);
        }
  
        response.send({
          message: `all fields of getRecherchCommentaireIdPj `,
          data: result,
        })
        // console.log(`data: `, result);
  
      });
  
    })

// /upload/Data/

 router.post('/upload/Data/',  upload.single('file'), (req: Request, res: Response) => {

    console.info(`[post]: uploadDataFile Réception d'un fichier`);          

     file2   = req.file;
     file3 = null;
     file3 = req.file?.buffer ;

    //  file3Nom = req.file?.filename ;

     file3Nom = req.file?.originalname ;

     file3Type = req.file?.mimetype ;
     
    //  console.log("file2: ", file2);
    //  console.log("file3: ", file3);
    //  console.log("file3_buffer: ", file3);
    //  console.log("file3Nom: ", file3Nom);
    //  console.log("file3Type: ", file3Type);
                            
     res.send({
                    message: 'uploadDataFile created'
                    
                });
    

        // database.query(file3Nom, (err, result) => {                            
        //     console.log('err2:', err);                            
        //     console.log('data: ', result);                                
        //     res.send({
        //                 message: 'data upload commentaire created',
        //                 data: result
        //             });
        // });
        
 });


 

// createCommentaire22
    
router.post('/createCommentaire22/:data', upload.single('file'), (req, res) => {    

    // console.info(`[post]: create data commentaire22`);

     let data= req.params.data;
     file4 = req.file?.buffer ;  
     file4Nom = req.file?.originalname ;
     file4Type = req.file?.mimetype ;
    //  file4Type = req.file?.mimetype ;

    // console.log("data: ", data);  
    // console.log("file4: ", file4);
    // console.log("file4_buffer: ", file4);
    // console.log("file4Nom: ", file4Nom);
    // console.log("file4Type: ", file4Type);
    // console.log( 'req.body: ',req.body);

    let identifiant = req.body['selectedIdentifiant'];

    let nomIdentifiant = req.body['selectedNom'];

    let prenomIdentifiant = req.body['selectedPrenom'];

    let email = req.body['selectedEmail'];

    let commentaire = req.body['selectedComment'];

  //   let typeMimePieceJointe = req.body['selectedType'];

    let typeMimePieceJointe = file3Type;

  //   let choix  = req.body['selectedChoix'];  

    let nomPieceJointe  = file3Nom;  

    // Apostrophe(nomPieceJointe);
    // nomPieceJointe  = Chaine_T;

    nomPieceJointe  = Apostrophe(nomPieceJointe);

    let famille = req.body['selectedFamille'];

    let societe = req.body['selectedSociete'];

    
    // console.log( 'identifiant: ',identifiant);
    // console.log( 'nomIdentifiant: ',nomIdentifiant);
    // console.log( 'prenomIdentifiant: ',prenomIdentifiant);
    // console.log( 'commentaire: ',commentaire);    
    // console.log( 'typeMimePieceJointe: ', typeMimePieceJointe); 
    // console.log( 'nomPieceJointe: ', nomPieceJointe);  
    // console.log( 'famille: ', famille);
    // console.log( 'societe: ', societe);
  // console.log("pieceJointe: ", file3);

  let binaryContentHexa = file3.toString('hex');

   let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
      values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
      '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;
                          
      // console.log( 'qr: ',qr)

      // file3  = null;

      database.query(qr, (err, result) => {
                          
          // console.log('err2:', err)
                          
          // console.log('data: ', result);
                              
          res.send({
                      message: 'data commentaire created',
                      data: result
                  });
      });   

}); // createCommentaire22


// createCommentaire
    
router.post('/createCommentaire', (req, res) => {    

      console.info(`[post]: create data commentaire `);

      // console.log( 'req.body: ',req.body);

      let identifiant = req.body['selectedIdentifiant'];
      let nomIdentifiant = req.body['selectedNom'];
      let prenomIdentifiant = req.body['selectedPrenom'];
      let email = req.body['selectedEmail'];
      let commentaire = req.body['selectedComment'];

    //   let typeMimePieceJointe = req.body['selectedType'];
    //   let typeMimePieceJointe = file3Type;
    //   let choix  = req.body['selectedChoix'];  
    //   let nomPieceJointe  = file3Nom;  

      let famille = req.body['selectedFamille'];
      let societe = req.body['selectedSociete'];

      
      // console.log( 'identifiant: ',identifiant);
      // console.log( 'nomIdentifiant: ',nomIdentifiant);
      // console.log( 'prenomIdentifiant: ',prenomIdentifiant);
      // console.log( 'commentaire: ',commentaire);
      // console.log( 'typeMimePieceJointe: ', typeMimePieceJointe); 
      // console.log( 'nomPieceJointe: ', nomPieceJointe);    
      // console.log( 'famille: ', famille);
      // console.log( 'societe: ', societe);

// let i = 0;
// let j = 0;                

// let uniteCible = '';
// let repertoireCible = '';
// let nomPieceJointe = '';

// if (choix) {

//         while ( choix[i] !== "\\" ) {
//             uniteCible = uniteCible + choix[i];
//             i++;
//         }    
//         console.log("uniteCible: " + uniteCible);     
//         j = i + 1;    
//         while (choix[j] !== '\\') {
//             repertoireCible = repertoireCible + choix[j];
//             j++;
//         }    
//         console.log("repertoireCible: " + repertoireCible);   
//         for (let l = j + 1; l < choix.length; l++ ) {
//             nomPieceJointe = nomPieceJointe + choix[l];
//         }
//         // nomPieceJointe =  an + mo + jr + hr + mn + "_" + nomPieceJointe;
//         nomPieceJointe =  an + mo + jr + "_" + nomPieceJointe;
//         console.log("nomPieceJointe: " + nomPieceJointe); 

// }

// let pieceJointe = req.file?.buffer ;
// let pieceJointe = file3 ;
// console.log("pieceJointe: ", file3);
// let binaryContentHexa = file3.toString('hex');

    //  let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
    //     values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
    //     '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa},'${famille}','${societe}')`;

        let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,famille,societe)
        values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
        '${commentaire}','${famille}','${societe}')`;
                            
        // console.log( 'qr: ',qr)

        // file3  = null;

        database.query(qr, (err, result) => {
                            
            // console.log('err2:', err);                            
            // console.log('data: ', result);
                                
            res.send({
                        message: 'data commentaire created',
                        data: result
                    });
        });

 }); // createCommentaire

 


// createCommentaire

// router.post('/createCommentaire', (req, res) => {

        //  console.info(`[post]: create data commentaire `);

//       console.log( 'req.body: ',req.body);

//       let identifiant = req.body['selectedIdentifiant'];

//       let nomIdentifiant = req.body['selectedNom'];

//       let prenomIdentifiant = req.body['selectedPrenom'];

//       let email = req.body['selectedEmail'];

//       let commentaire = req.body['selectedComment'];

//       let typeMimePieceJointe = req.body['selectedType'];

//       let choix  = req.body['selectedChoix'];  

//       let famille = req.body['selectedFamille'];

//       let societe = req.body['selectedSociete'];



// let i = 0;
// let j = 0;                

// let uniteCible = '';
// let repertoireCible = '';
// let nomPieceJointe = '';

// if (choix) {

//         while ( choix[i] !== "\\" ) {
//             uniteCible = uniteCible + choix[i];
//             i++;
//         }
    
//         console.log("uniteCible: " + uniteCible); 
    
//         j = i + 1;
    
//         while (choix[j] !== '\\') {
//             repertoireCible = repertoireCible + choix[j];
//             j++;
//         }
    
//         console.log("repertoireCible: " + repertoireCible);   



//         for (let l = j + 1; l < choix.length; l++ ) {
//             nomPieceJointe = nomPieceJointe + choix[l];
//         }

//         // nomPieceJointe =  an + mo + jr + hr + mn + "_" + nomPieceJointe;

//         nomPieceJointe =  an + mo + jr + "_" + nomPieceJointe;

//         console.log("nomPieceJointe: " + nomPieceJointe); 
        
// }



// const filePath = "src/" + nomPieceJointe;


// console.log("filePath: ", filePath );



// // Lecture du contenu du fichier
// fs.readFile(filePath, (err, data) => {

//         if (err) {
//             console.error('Erreur lors de la lecture du fichier :', err);
//             return;
//         }

//         // Création de l'objet File
//         const file = new File([data], filePath, { type: 'text/plain' });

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

//        });   
                
// });

               



//                 console.log( 'identifiant: ',identifiant);

//                 console.log( 'nomIdentifiant: ',nomIdentifiant);

//                 console.log( 'prenomIdentifiant: ',prenomIdentifiant);

//                 console.log( 'commentaire: ',commentaire);    

//                 console.log( 'typeMimePieceJointe: ', typeMimePieceJointe);  

//                 console.log( 'choix: ', choix);             

//                 console.log( 'famille: ', famille);

//                 console.log( 'societe: ', societe);


 

// });




// createCommentairePj
    
// router.post('/createCommentairePj', (req, res) => {    

//     console.info(`[post]: create data commentairePj `);

//     console.log( 'req.body: ',req.body);      
   

//     let idCommentaire = req.body['selectedId'];

//     console.log("idCommentaire: ", idCommentaire);



//     // let typeMimePieceJointe = req.body['selectedType'];

//     let typeMimePieceJointe = file3Type;

//     console.log("typeMimePieceJointe: ", typeMimePieceJointe);



//     // let choix  = req.body['selectedChoix'];     

//     let nomPieceJointe  = file3Nom;  

//     console.log("nomPieceJointe: ", nomPieceJointe);



//     console.log("pieceJointe: ", file3);
//     let binaryContentHexa = file3.toString('hex');



//       let qr = `INSERT INTO commentairepj (idCommentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe)
//             values('${idCommentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa})`;
                          
//       console.log( 'qr: ',qr)

//       file3  = null;     

//       database.query(qr, (err, result) => {
                          
//           console.log('err2:', err)
                          
//           console.log('data: ', result);  
                              
//           res.send({
//                       message: 'data commentairepj created',
//                       data: result
//                   });
//       });

   

// });



// createCommentairePj
    
router.post('/createCommentairePj/:data',upload.single('file'),(req, res) => {    

    console.info(`[post]: create data commentairePj `);

    // console.log( 'req.body: ',req.body);       

    let idCommentaire = req.params.data;

    // console.log("idCommentaire: ", idCommentaire);

//     file4 = req.file?.buffer ;  

//     file4Nom = req.file?.originalname ;

//     file4Type = req.file?.mimetype ;

//    file4Type = req.file?.mimetype ;

   

//    console.log("file4: ", file4);

//    console.log("file4_buffer: ", file4);

//    console.log("file4Nom: ", file4Nom);

//    console.log("file4Type: ", file4Type);



    // let typeMimePieceJointe = req.body['selectedType'];

    let typeMimePieceJointe = req.file?.mimetype ;

    // console.log("typeMimePieceJointe: ", typeMimePieceJointe);



    // let choix  = req.body['selectedChoix'];     

   

    let nomPieceJointe  = req.file?.originalname;   

    nomPieceJointe  = Apostrophe(nomPieceJointe);

 

    // console.log("nomPieceJointe: ", nomPieceJointe);
    // console.log("pieceJointe: ", req.file?.buffer);

    let binaryContentHexa = req.file?.buffer.toString('hex');

      let qr = `INSERT INTO commentairepj (idCommentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe)
            values('${idCommentaire}','${typeMimePieceJointe}','${nomPieceJointe}',0x${binaryContentHexa})`;
                          
      // console.log( 'qr: ',qr)

      // file3  = null;     

      database.query(qr, (err, result) => {
                          
          // console.log('err2:', err)
                          
          // console.log('data: ', result);  
                              
          res.send({
                      message: 'data commentairepj created',
                      data: result
                  });
      });

}); // createCommentairePj


//get Email

router.get('/getEmail', (req: Request , res: Response) => {

    console.info(`[get]: get Email `);

    let identifiantEdit =  req.query.identifiantEdit;

    // console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select email from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    // console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                // console.log(err, 'dberr');
            }
                      
            // console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }    

        });
  
  }); //get Email


//get Nom

router.get('/getNom', (req: Request , res: Response) => {

    // console.info(`[get]: get Nom `);

    let identifiantEdit =  req.query.identifiantEdit;

    // console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select nom from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                // console.log(err, 'dberr');
            }
                      
            // console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }
          
  
        });
  
  }); //get Nom

  
//get Prenom

router.get('/getPrenom', (req: Request , res: Response) => {

    console.info(`[get]: get Prenom `);


    let identifiantEdit =  req.query.identifiantEdit;

    // console.log( 'identifiantEdit: ',identifiantEdit)
  
    let qr = `select prenom from utilisateurs where identifiant = '${identifiantEdit}'`;
    
    // console.log( 'qr: ',qr);
  
        database.query(qr, (err, result) => {
          
            if (err) {
                console.log(err, 'dberr');
            }
                      
            // console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({

                    messages: 'compteur',
                    data:  result
            
                });
            // }       
  
        });
  
  }); //get Prenom

  
//getMaxCommentaire

router.get('/getMaxCommentaire', (req: Request , res: Response) => {

    console.info(`[get]: getMaxCommentaire`);
    
    let qr = `select max(id) as max2 from commentaire`;
    
    // console.log( 'qr: ',qr)
  
        database.query(qr, (err, result) => {
          
            if (err) {
                // console.log(err, 'dberr');
            }
                      
            // console.log( 'data: ',result)
  
            // if (result.length > 0) {
          
                res.send({
                    messages: 'maxCommentaire',
                    data:  result            
                });
            // }
          
  
        });
  
  }); //getMaxCommentaire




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
 
 }); // remplissageHistoriquePage  


export { router as commentaireRoutes };
  




 

