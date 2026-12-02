
import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginInfomation } from '@sharedModels/login.model';
import { jwtDecode } from 'jwt-decode';
import { LoginApiService } from './login-api.service';
import { HttpClient, HttpHeaders,HttpResponse  } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent implements OnInit {

   expediteur: string = "noreply-ph@beta.francetravail.fr";
   destinataire: string = " ";   
   sujet: string = "Votre mot de passe oublié";
   message: string | undefined ;
   message2: string | undefined ;

  utilisateurForm = new UntypedFormGroup({
    'identifiant': new UntypedFormControl('', Validators.required),
    'motDePasse': new UntypedFormControl('', Validators.required),
    'nomUtilisateur': new UntypedFormControl('', Validators.required),
    'prenomUtilisateur': new UntypedFormControl('', Validators.required)     
  });

  
  nomUtilisateurBackendData: any[] =[]; 

  prenomUtilisateurBackendData: any[] =[]; 
  
  identifiantEdit:  any | undefined; 
  motDePasseEdit: any | undefined;
  nom: string | undefined;
  prenom : string | undefined;

  nomUtilisateur: any;
  nomUtilisateur_2: any;

  prenomUtilisateur: any;
  prenomUtilisateur_2: any;

  Chaine_T: string = "";
  Chaine_T2: string = " ";
   
  I: number = 0;
  J: number = 0;
  nbEssais: number = 0;

  loginInformation: LoginInfomation;
  errorMessage: string;

  
  password: string = '';
  showPassword: boolean = false;

  constructor(private service: LoginApiService,private router:Router,private http: HttpClient )  {



       console.log ("Nadal2: " );
    
       this.loginInformation = {
           identifiant: '',     
       };

       this.errorMessage = '';    
  }

// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {           


              localStorage.setItem('identifiantEdit', "");  
                    
              localStorage.setItem('motDePasseEdit', "");              
              
              console.log ('identifiantEdit: ', this.identifiantEdit);

              console.log ('motDePasseEdit: ', this.motDePasseEdit);


              




              // console.log('getDataFromURL ');

              // this.getDataFromURL();

              // console.log('getDataAndHeadersFromURL() ');

              // this.getDataAndHeadersFromURL();

              // this.getDataAndHeadersFromURLProd();

  }

  // getDataFromURL
  
  getDataFromURL() {
    const url = 'https://partenaires-habilitations-qualif.beta.francetravail.fr/identification2';
    this.http.get(url, { responseType: 'text' }).subscribe(
      (data) => {
        console.log('Contenu HTML récupéré avec succès : ', data);

         // Accéder aux en-têtes de la réponse
        //  const headers: HttpHeaders = response.headers;

      
       
        // Vous pouvez maintenant utiliser le contenu HTML comme bon vous semble
      },
      (error) => {
        console.error('Une erreur s\'est produite : ', error);
      }
    );

  } // getDataFromURL
  
  // getDataAndHeadersFromURL()

  getDataAndHeadersFromURL() {
    const url = 'https://partenaires-habilitations-qualif.beta.francetravail.fr/identification';
    this.http.get(url, { observe: 'response', responseType: 'text' }).subscribe(
      (response: HttpResponse<any>) => {
        // Récupérer les en-têtes de la réponse
        const headers = response.headers;

        // console.log('En-têtes de la réponse : ', headers);

             // Lisez le header X-Forwarded-Login
        
                          const forwardedLogin = headers.get('X-Forwarded-Login');
        
               // Affichez le header dans la console ou effectuez d'autres traitements
        
                          // console.log('X-Forwarded-Login: ', forwardedLogin);

                          this.utilisateurForm.controls['identifiant'].setValue(forwardedLogin);

                          const bouton = document.getElementById('onValiderSelect');

                          // Vérifiez si le bouton existe
                          if (bouton) {
                              // Créez un événement de clic
                              const clicEvent = new MouseEvent('click', {
                                  bubbles: true,
                                  cancelable: true,
                                  view: window
                              });
            
                              // Déclenchez l'événement de clic sur le bouton
                              bouton.dispatchEvent(clicEvent);
                          } else {
                              console.error('Le bouton spécifié est introuvable.');
                          }


        // Si vous avez besoin d'accéder à des en-têtes spécifiques, vous pouvez les récupérer comme ceci :
        // const contentType = response.headers.get('Content-Type');
      },
      (error) => {
        console.error('Une erreur s\'est produite : ', error);
      }
    );

  }  // getDataAndHeadersFromURL()


// getDataAndHeadersFromURLProd()

  getDataAndHeadersFromURLProd() {
    const url = 'https://partenaires-habilitations.beta.francetravail.fr/identification';
    this.http.get(url, { observe: 'response', responseType: 'text' }).subscribe(
      (response: HttpResponse<any>) => {
        // Récupérer les en-têtes de la réponse
        const headers = response.headers;

        // console.log('En-têtes de la réponse : ', headers);

             // Lisez le header X-Forwarded-Login
        
                          const forwardedLogin = headers.get('X-Forwarded-Login');
        
               // Affichez le header dans la console ou effectuez d'autres traitements
        
                          // console.log('X-Forwarded-Login: ', forwardedLogin);

                          this.utilisateurForm.controls['identifiant'].setValue(forwardedLogin);


                          const bouton = document.getElementById('onValiderSelect');

                          // console.log ('bouton: ', bouton);

                          // Vérifiez si le bouton existe
                          if (bouton) {
                              // Créez un événement de clic
                              const clicEvent = new MouseEvent('click', {
                                  bubbles: true,
                                  cancelable: true,
                                  view: window
                              });
            
                              // Déclenchez l'événement de clic sur le bouton
                              bouton.dispatchEvent(clicEvent);
                          } else {
                              console.error('Le bouton spécifié est introuvable.');
                          }


        // Si vous avez besoin d'accéder à des en-têtes spécifiques, vous pouvez les récupérer comme ceci :
        // const contentType = response.headers.get('Content-Type');
      },
      (error) => {
        console.error('Une erreur s\'est produite : ', error);
      }
    );

  }

  // onValider()
  // permet d'accéder au menu si le login de la DGA-Tech est correct

    onValider() {
               
             this.service.checkUtilisateurExistance(this.utilisateurForm.value)
                  .subscribe((utilisateurExists: Boolean) => {

                   console.log('utilisateurExists : ', utilisateurExists); 
                   
                  

                  if (utilisateurExists) {

                    localStorage.setItem('identifiantEdit', this.utilisateurForm.controls['identifiant'].value);  
                    
                    localStorage.setItem('motDePasseEdit', this.utilisateurForm.controls['motDePasse'].value);  

                    this.identifiantEdit = localStorage.getItem('identifiantEdit');

                    this.motDePasseEdit = localStorage.getItem('motDePasseEdit');
                      
                    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                                this.nom = (res.data[0].nom);          
                                this.prenom = (res.data[0].prenom);                      
                                const now = new Date();
                                const dateFr = now.toLocaleString('fr-FR', {
                                  dateStyle: 'short',
                                  timeStyle: 'short'
                                });                   
                                console.log ("Login du site Ref_client: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                                this.service.remplissageJournalLog("Login du site Ref_client: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                    ((res: any) => {
                                    console.log ('resRemplissageHistoriquePage: ' , res);                        
                                })  //remplissageHistoriquePage                
                      })  // getNomPrenom


                    // console.log ('identifiantEdit2: ', this.identifiantEdit);

                    
                    // getNomUtilisateur

                      this.service.getNomUtilisateur(this.utilisateurForm.controls['identifiant'].value).subscribe((res: any) => {
                        this.nomUtilisateurBackendData = res.data;

                        // console.log ('this.nomUtilisateurBackendData: ', this.nomUtilisateurBackendData)
                        // console.log ('this.nomUtilisateurBackendData[0].nom: ', this.nomUtilisateurBackendData[0].nom)

                        this.nomUtilisateur = this.nomUtilisateurBackendData[0].nom;

                        this.Apostrophe(this.nomUtilisateur);

                        this.nomUtilisateur_2 = this.Chaine_T;                       

                        this.utilisateurForm.controls['nomUtilisateur'].setValue(this.nomUtilisateur_2);
                         
                       
                       // getPrenomUtilisateur

                       console.log ('this.utilisateurForm.controls[identifiant].value ' , this.utilisateurForm.controls['identifiant'].value)

                        this.service.getPrenomUtilisateur(this.utilisateurForm.controls['identifiant'].value).subscribe((res: any) => {
                          this.prenomUtilisateurBackendData = res.data;

                          // console.log ('this.prenomUtilisateurBackendData: ', this.prenomUtilisateurBackendData)
                          // console.log ('this.prenomUtilisateurBackendData[0].prenom: ', this.prenomUtilisateurBackendData[0].prenom) 
                          
                          this.prenomUtilisateur = this.prenomUtilisateurBackendData[0].prenom;

                          this.Apostrophe(this.prenomUtilisateur);

                          this.prenomUtilisateur_2 = this.Chaine_T;

                          this.utilisateurForm.controls['prenomUtilisateur'].setValue(this.prenomUtilisateur_2);


                        })  //getPrenomUtilisateur

                        // remplissageHistorique 
                          
                        this.service.remplissageHistorique(this.utilisateurForm.value).subscribe
                              ((res: any) => {
                                    // console.log ('resRemplissageHistorique: ' , res);                        
                         })  //remplissageHistorique  



                      }) // getNomUtilisateur
               
                      this.router.navigate(['/menu']);

                  } else {

                    // this.errorMessage = `
                    //   Vous n'êtes pas habilité pour vous connecter avec l'application 'Ref_Client'
                    // `;                   

                    this.errorMessage = `
                      Le mot de passe que vous avez saisi est erroné.
                      Veuillez le ressaisir.
                    `;

                     this.nbEssais++;

                     if (this.nbEssais === 3 ) {

                         alert ("Après 3 essais incorrects, vous allez être déconnecté. " +
                                  "En cliquant sur le bouton 'OK', vous serez automatiquement redirigé vers le site de 'Google'." )                          
                          document.location.href = 'https://www.google.com'
                     }
                    
                  }
                  

             });

    } // onValider()
  

//  Apostrophe(Chaine_T: any)
// Place dans une chaine de caractères deux guillemets à la place d'une

    Apostrophe(Chaine_T: any) {             

        // console.log ('Chaine_T_Apostrophe : ',  Chaine_T);

        this.Chaine_T2 = " ";
        this.I = 0;
        this.J = 0;

        this.J = Chaine_T.length;

        while (this.I < (this.J + 1)) {
            if (Chaine_T.substr(this.I, 1) ===  "'") {
                  this.Chaine_T2 = this.Chaine_T2 + "'" + "'"
            }
            else {
                  this.Chaine_T2 = this.Chaine_T2 + Chaine_T.substr(this.I, 1)
            }
            this.I++
        }

        this.Chaine_T = this.Chaine_T2.trim();

          //  console.log (' Chaine_T: ', this.Chaine_T);
          // console.log (' J: ',  this.J);

    } //  Apostrophe(Chaine_T: any)


    // onConnect = (token: any, refreshToken: boolean) => {
    //   const idToken: any = jwtDecode(token['id_token']);
    //   const email = idToken.email;
    //   // let dgsd  = idToken.sub.toUpperCase();

    //   let dgsd  = idToken.sub;

    //   console.log ("dgsd: ", dgsd   )

    // }

      // onMotPasseOublie

    onMotPasseOublie() {

            localStorage.setItem('identifiantEdit', this.utilisateurForm.controls['identifiant'].value); 

            this.service.getMotPasse(this.utilisateurForm.controls['identifiant'].value).subscribe((res: any) => { 
                                
                console.log ('res.data[0].nom: ', res.data[0].nom);     
                console.log ('res.data[0].prenom: ', res.data[0].prenom); 
                console.log ('res.data[0].identifiant: ', res.data[0].identifiant); 
                console.log ('res.data[0].motDePasse: ', res.data[0].motDePasse); 
                console.log ('res.data[0].email: ', res.data[0].email);                  
                

                this.destinataire = res.data[0].email;

                console.log ('this.destinataire: ', this.destinataire);

                // this.message = "Bonjour,"+ "\n" + "\n" + "\n"
                // + "Comme promis, voici votre mot de passe oublié :"+"\n" + "\n" + "\n"
                //         "                         - Mot de passe : "+  res.data[0].motDePasse+ "\n" + "\n" + 
                //         "Cordialement, "+ "\n" +
                //         "L’équipe Relation Partenaire" 

                this.message = "Bonjour,"+ "<BR><BR><BR>"
                + "Comme promis, voici votre mot de passe oublié :"+"<BR><BR><BR>"
                       
                this.message2 =  "- Mot de passe : "+ res.data[0].motDePasse+ "<BR><BR>"  + 
                                "Cordialement, "+ "<BR>" +
                                "L’équipe Relation Partenaire" 


                 console.log ('this.message: ', this.message);

              

                 this.service.sendMail(this.expediteur,this.destinataire,this.sujet,this.message + this.message2).subscribe((res: any) => {})

                // alert ("L'usager " + res.data[0].prenom + " " + res.data[0].nom + " va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
                //         "son mot de passe oublié.")

                 alert ("L'usager concerné va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
                        "son mot de passe oublié.")       
            })

    } // onMotPasseOublie


      // togglePassword() {
      //         const input = document.getElementById("password");
      //         input.type = input.type === "password" ? "text" : "password";
      //       }

      //   clearPassword() {
      //         document.getElementById("password").value = "";
      //       }
    
    togglePassword(): void {
       this.showPassword = !this.showPassword;
    }

     clearPassword(): void {
        this.password = '';
      }

} 


