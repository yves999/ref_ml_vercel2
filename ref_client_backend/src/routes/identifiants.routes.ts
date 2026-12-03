import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../database';
// import { nodemailer } from 'nodemailer';

// import nodemailer from 'nodemailer';

//  const nodeMailer = require ('nodemailer');

 var nodemailer = require('nodemailer');

let router: Router = express.Router({ mergeParams: true });

// checkUtilisateurExistance

// router.get('/utilisateurExists', (request: Request, response: Response) => {

//   // TODO: Add type
//   let identifiant = request.query['identifiant'];
//   let motDePasse = request.query['motDePasse'];

//   console.info(`[get]: identifiant ${identifiant}`);

//   let query = `
//     SELECT COUNT(*) AS utilisateursCount
//     FROM
//       Utilisateurs WHERE Utilisateurs.identifiant = '${identifiant}'
//         AND
//       Utilisateurs.motDePasse = '${motDePasse}'
//   `;

//   console.log( 'query: ',query )

//   database.query(query, (error: QueryError, result: RowDataPacket) => {
//     if (error) {
//       console.error(`[database]: on getting identifiant  ${identifiant} error: ${error}`);
//     }

//     let utilisateurExists = result[0]['utilisateursCount'] === 1;

//     response.send({
//       message: `contact-partenaire ${result} created`,
//       data: utilisateurExists
//     })
//   });
// });


router.get('/utilisateurExists', async (request: Request, response: Response) => {

  const identifiant = String(request.query['identifiant'] ?? '');
  const motDePasse = String(request.query['motDePasse'] ?? '');

  console.info(`[get]: identifiant ${identifiant}`);

   console.log(`[get]: identifiant ${identifiant}`);

  // const query = `
  //   SELECT COUNT(*) AS utilisateursCount
  //   FROM Utilisateurs
  //   WHERE identifiant = ?
  //   AND motDePasse = ?
  // `;

  // try {
  //   database.query(
  //     query,
  //     [identifiant, motDePasse],
  //     (error: QueryError | null, result: RowDataPacket[]) => {

  //       if (error) {
  //         console.error('[database] erreur TiDB:', error);
  //         return response.status(500).json({
  //           message: 'Erreur lors de la consultation de la base de données'
  //         });
  //       }

  //       const utilisateurExists =
  //         Number(result[0].utilisateursCount) === 1;

  //       return response.status(200).json({
  //         message: 'Vérification effectuée',
  //         data: utilisateurExists
  //       });
  //     }
  //   );

  // } catch (error) {
  //   console.error('[backend] erreur:', error);

  //   return response.status(500).json({
  //     message: 'Erreur interne du serveur'
  //   });
  // }


});



// getMotPasse

router.get('/utilisateurMotPasse/:id', (req, res) => {
   
  let identifiantCible = req.params.id;

  console.info(`[get]: getMotPasse `);

  let qr = `select nom,prenom,identifiant,motDePasse,email from utilisateurs where identifiant = '${identifiantCible}' `;

  console.log( 'qr: ',qr)

  database.query(qr, (err, result) => {

      if (err) { console.log(err); }
       
      console.log('data: ', result);

      res.send(
          {
              message: 'getMotPasse',
              data: result
          }
      )
  });
});


  // sendMail

// return this.http.put('${this.baseURL}/backend/mail/${expediteurCible},${destinataireCible},${sujetCible},${messageCible}`', email);

// router.put('/mail/:id', (req, res) => { 

router.put('/mail/', (req, res) => { 


    const nodeMailer = require ('nodemailer');

  //  var nodemailer = require('nodemailer');
  
  // postio.beta.francetravail.fr
  //  const mailHst = 'vipsmtphub2.sip91.pole-emploi.intra';
   const mailHst = 'postio.beta.francetravail.fr';
   const mailPort = '25';

    
  const config = { 
    host: mailHst,
    // service: mailHst,
    port: mailPort,
    tls: { ciphers:'SSLv3',
           rejectUnauthorized: false
         }, // tls
    // secure: true,
       secure: false,
  } // config


  // let indicateurId = req.params.id;

  console.info(`[put]: /mail `);

  // console.log("req.params.id: "  + req.params.id); 

  // let i = 0;
  // let j = 0;
  // let l = 0;
  // let m = 0;

  // let expediteurCible ='';
  // let destinataireCible ='';
  // let sujetCible ='';
  // let messageCible ='';

  
  //   while (indicateurId[i] !== ',') {
  //       expediteurCible = expediteurCible + indicateurId[i];
  //       i++;
  //   }

  //   console.log(" expediteurCible: "  + expediteurCible); 

  //   j = i + 1;


  //   while (indicateurId[j] !== ',') {
  //     destinataireCible = destinataireCible + indicateurId[j];
  //     j++;
  //   }

  //   console.log(" destinataireCible: " + destinataireCible); 

    
  //   l = j + 1;

  //   while (indicateurId[l] !== ',') {
  //     sujetCible = sujetCible + indicateurId[l];
  //     l++;
  //   }

  //   console.log(" sujetCible: " + sujetCible); 


  //   for (let m = l + 1; m < indicateurId.length; m++ ) {
  //     messageCible = messageCible + indicateurId[m];
  //   }

  //   console.log(" messageCible : "  + messageCible); 

    var transporter = nodeMailer.createTransport(config);


    //  Envoyer le message

    // const message = { from: expediteurCible,
    //   to: destinataireCible,
    //   subject: sujetCible,
    //   html: messageCible
    // } // message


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






export { router as identifiantsRoutes };
