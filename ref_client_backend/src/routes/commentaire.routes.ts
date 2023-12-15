

import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';

let router: Router = express.Router({ mergeParams: true });


router.post('/createCommentaire', (req, res) => {

    console.info(`[post]: create data commentaire `);
  
    // console.log(req.body, 'createdata');

      let identifiant = req.body['selectedIdentifiant'];

      let commentaire = req.body['selectedComment'];

      let email = req.body['selectedEmail'];


    console.log( 'commentaire: ',commentaire)


    console.log( 'identifiant: ',identifiant)

    let qr = `INSERT INTO commentaire (identifiant,commentaire,dateComment,heureComment,mailUtilisateur)
           values('${identifiant}','${commentaire}',CURDATE(),CURTIME(),'${email}')`;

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

 // sendMail

 router.put('/mail/', (req, res) => { 


    const nodeMailer = require ('nodemailer');
    const mailHost = 'postio.beta.pole-emploi.fr';
    const mailPort = '25';
     
   const config = { 
     host: mailHost,
     port: mailPort,
     tls: { ciphers:'SSLv3',
            rejectUnauthorized: false
          }, // tls
  
        secure: false,
   } // config
 
 
   // let indicateurId = req.params.id;
 
   console.info(`[put]: /mail `);
 
   // console.log("req.params.id: "  + req.params.id); 
 
 
 
     var transporter = nodeMailer.createTransport(config);
 
 
     //  Envoyer le message
 
 
     console.log(" req.body.from : "  + req.body.from); 
     console.log(" req.body.to : "  + req.body.to); 
     console.log(" req.body.subject : "  + req.body.subject); 
     console.log(" req.body.htmlbody : "  + req.body.htmlbody); 
 
 
     const message = { from: req.body.from,
       to:  req.body.to,
       subject:  req.body.subject,
       html:  req.body.htmlbody
     } // message
 
     console.log(" message : "  + message); 
 
       transporter.sendMail(message, (error: string, info: any) => {
           if (error) {
             console.log(error);
             // console.log(commonFunc.maintenant() + '\t[MAIL ERROR]\t' + error + ' à ' + req.body.to + ' => ' + req.body.subject);
             res.status(200).send({success: false})
           } else {
               // console.log(commonFunc.maintenant() + '\t[MAIL]\tà ' + req.body.to + ' => ' + req.body.subject);
               res.status(200).send({success: true});
           } // if
       }); // transporter.sendMail
 
 });



export { router as commentaireRoutes };


