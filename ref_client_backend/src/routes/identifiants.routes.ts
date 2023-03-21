import express, { Request, Response, Router } from 'express';
import { QueryError, RowDataPacket } from 'mysql2';
import { database } from '../databaseConnection';
// import { nodemailer } from 'nodemailer';

// import nodemailer from 'nodemailer';

//  const nodeMailer = require ('nodemailer');

 var nodemailer = require('nodemailer');

let router: Router = express.Router({ mergeParams: true });

router.get('/utilisateurExists', (request: Request, response: Response) => {

  // TODO: Add type
  let identifiant = request.query['identifiant'];
  let motDePasse = request.query['motDePasse'];

  console.info(`[get]: identifiant ${identifiant}`);

  let query = `
    SELECT COUNT(*) AS utilisateursCount
    FROM
      Utilisateurs WHERE Utilisateurs.identifiant = '${identifiant}'
        AND
      Utilisateurs.motDePasse = '${motDePasse}'
  `;

  database.query(query, (error: QueryError, result: RowDataPacket) => {
    if (error) {
      console.error(`[database]: on getting identifiant  ${identifiant} error: ${error}`);
    }

    let utilisateurExists = result[0]['utilisateursCount'] === 1;

    response.send({
      message: `contact-partenaire ${result} created`,
      data: utilisateurExists
    })
  });
});



//getMotPasse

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

router.put('/mail/:id', (req, res) => { 


    const nodeMailer = require ('nodemailer');

  //  var nodemailer = require('nodemailer');
  
  // postio.beta.pole-emploi.fr
  //  const mailHost = 'vipsmtphub2.sip91.pole-emploi.intra';
   const mailHost = 'postio.beta.pole-emploi.fr';
   const mailPort = '25';

    
  const config = { 
    host: mailHost,
    // service: mailHost,
    port: mailPort,
    tls: { ciphers:'SSLv3',
           rejectUnauthorized: false
         }, // tls
    // secure: true,
       secure: false,
  } // config


  let indicateurId = req.params.id;

  console.info(`[put]: /mail `);

  console.log("req.params.id: "  + req.params.id); 

  let i = 0;
  let j = 0;
  let l = 0;
  let m = 0;

  let expediteurCible ='';
  let destinataireCible ='';
  let sujetCible ='';
  let messageCible ='';

  
    while (indicateurId[i] !== ',') {
        expediteurCible = expediteurCible + indicateurId[i];
        i++;
    }

    console.log(" expediteurCible: "  + expediteurCible); 

    j = i + 1;


    while (indicateurId[j] !== ',') {
      destinataireCible = destinataireCible + indicateurId[j];
      j++;
    }

    console.log(" destinataireCible: " + destinataireCible); 

    
    l = j + 1;

    while (indicateurId[l] !== ',') {
      sujetCible = sujetCible + indicateurId[l];
      l++;
    }

    console.log(" sujetCible: " + sujetCible); 


    for (let m = l + 1; m < indicateurId.length; m++ ) {
      messageCible = messageCible + indicateurId[m];
    }

    console.log(" messageCible : "  + messageCible); 

    var transporter = nodeMailer.createTransport(config);


    //  Envoyer le message

    const message = { from: expediteurCible,
      to: destinataireCible,
      subject: sujetCible,
      html: messageCible
    } // message


    // var mailOptions = {
    //   from: 'votre-email.d@exemple.com', 
    //     to: 'exemple@gmail.com', 
    //    subject: "le sujet de votre email", 
    //     text: "le contenu de votre email"
    //   };
    //   transporter.sendMail(mailOptions, function(error, info){
    //         if (error) {
    //           console.log(error);
    //         } else {
    //           console.log('Email sent: ' + info.response);
    //         }
    //       })



    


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



      // sendMail(a: string, sujet: string, message: string, copies: string = ''): any {

      //   console.log (" service mail:");
        
    
      //   const email = {to: a, cc: copies, subject: this.origine + sujet, htmlbody: message};
      //   return this.http.put(this.mailUrl, email, httpOptions).subscribe({
      //     next: data =>   { return data; },
      //     error: error => { console.error('Il y a eu une erreur !', error); return null; }
      //   }); // subscribe
      // } // sendMail()
    //-----------------------------------------------------------------------------

      // const message = { from: env.mail.emetteur,
      //   to: dest,
      //   cc: encopies,
      //   subject: req.body.subject,
      //   html: req.body.htmlbody
      //       } // message



});



//  updateDataUtilisateur

// updateDataUtilisateur(data: any, nomCible: any,prenomCible: any): Observable<any> {

// return this.http.put(`${this.baseURL}/backend/utilisateurs/utilisateurUpdate/${nomCible},${prenomCible}`, data);

// router.put('/utilisateurUpdate/:id', (req, res) => { 

//     let indicateurId = req.params.id;
//     let i = 0;
//     let nomCible ='';
//     let prenomCible ='';


//     while (indicateurId[i] !== ',') {
//         nomCible= nomCible + indicateurId[i];
//         i++;
//     }

//     console.log(" nomCible: "    + nomCible); 

//     for (let j = i + 1; j < indicateurId.length; j++ ) {
//         prenomCible = prenomCible + indicateurId[j];
//     }

//     console.log(" prenomCible: "    + prenomCible); 

//     console.info(`[put]: updateDataUtilisateur `);
    
//     let newNom = req.body['selectedNom'];
//     let newPrenom = req.body['selectedPrenom'];      
//     let newIdentifiant = req.body['selectedIdentifiant'];
//     let newMotPasse = req.body['selectedMotPasse'];
//     let newEmail = req.body['selectedEmail'];
//     let newStatut = req.body['selectedUtilisateur'];

  
//     let qr = `UPDATE utilisateurs SET nom = '${newNom}',prenom = '${newPrenom}',identifiant = '${newIdentifiant}',motDePasse = '${newMotPasse}',       
//                  email = '${newEmail}',statut = '${newStatut}'  WHERE nom = '${nomCible}' and prenom = '${prenomCible}'`;	
   
//       console.log ( 'qr: ' , qr)

//      database.query(qr, (err, result) => {
   
//            if (err) { console.log(err); }

//             console.log('data: ', result);
   
//            res.send({
//                message: 'data utilisateur updated',
//                data: result
//            });
//        });
   
//  });





export { router as identifiantsRoutes };
