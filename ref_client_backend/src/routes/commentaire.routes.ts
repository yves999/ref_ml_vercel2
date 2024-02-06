

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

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

const load  = "src/../../ref_client_frontend/src/assets";


const today = new Date();
var an = today.getFullYear();
var mo = ('0' + (today.getMonth()+1)).slice(-2);
var jr = ('0' + today.getDate()     ).slice(-2);
var hr = ('0' + today.getHours()    ).slice(-2);
var mn = ('0' + today.getMinutes()  ).slice(-2);
var sc = ('0' + today.getSeconds()  ).slice(-2);
var ms = ('00' + today.getMilliseconds()  ).slice(-3)






const multer = require('multer');

var storage = multer.diskStorage({
      destination: (req: any, file: any, callback: (arg0: null, arg1: string) => void) => {
        callback(null, load);
      },
      filename: (req: any, file: { originalname: string; mimetype: string | number; }, callback: (arg0: null, arg1: string) => void) => {
        
        // callback(null,  Date.now() + '_' + file.originalname);

        //    callback(null, file.originalname);

        //    callback(null, an + mo + jr + hr + mn + "_" + file.originalname);

           callback(null, an + mo + jr +  "_" + file.originalname);

      }
    });

 var upload = multer({storage: storage});


 
// uploadDataFile


 router.post('/upload/Data/', upload.single('file'),(req: Request, res: Response) => {

        console.info(`[post]: uploadDataFile Réception d'un fichier`);       

        console.log ("req.body: ", req.body);

        console.log ("file: ", upload.single('file'));

        // console.log ( req.body);
        
 });


// createCommentaire

// createCommentaire (data: any): Observable<any> {

//     return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`, data);

//   } 



router.post('/createCommentaire', (req, res) => {

    console.info(`[post]: create data commentaire `); 
  

     console.log("req.body: ", req.body);



      let identifiant = req.body['selectedIdentifiant'];

      let nomIdentifiant = req.body['selectedNom'];

      let prenomIdentifiant = req.body['selectedPrenom'];

      let email = req.body['selectedEmail'];

      let commentaire = req.body['selectedComment'];

      let typeMimePieceJointe = req.body['selectedType'];


      let choix  = req.body['selectedChoix'];  


     let pieceJointe = req.body['selectedFile'];

      let famille = req.body['selectedFamille'];

      let societe = req.body['selectedSociete'];

      console.log( 'req.body: ',req.body);


      console.log( 'identifiant: ',identifiant);

      console.log( 'nomIdentifiant: ',nomIdentifiant);

      console.log( 'prenomIdentifiant: ',prenomIdentifiant);

      console.log( 'commentaire: ',commentaire);    

      console.log( 'typeMimePieceJointe: ', typeMimePieceJointe);  

      console.log( 'choix: ', choix);

      console.log( 'pieceJointe: ',pieceJointe);  

      console.log( 'famille: ',famille);

      console.log( 'societe: ',societe);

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



  

    // let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,nomPieceJointe,pieceJointe,famille,societe)
    //        values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
    //        '${commentaire}','${nomPieceJointe}','${pieceJointe}','${famille}','${societe}')`;


           
    let qr = `INSERT INTO commentaire (identifiant,dateIdentifiant,heureIdentifiant,nomIdentifiant,prenomIdentifiant,mailIdentifiant,commentaire,typeMimePieceJointe,nomPieceJointe,pieceJointe,famille,societe)
    values('${identifiant}',CURDATE(),CURTIME(),'${nomIdentifiant}','${prenomIdentifiant}','${email}', 
    '${commentaire}','${typeMimePieceJointe}','${nomPieceJointe}','${pieceJointe}','${famille}','${societe}')`;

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
  






    
    








export { router as commentaireRoutes };
  





