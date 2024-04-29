
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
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

  utilisateurForm = new FormGroup({
    'identifiant': new FormControl('', Validators.required)     
  });

  
  
  identifiantEdit:  any;  
   

  loginInformation: LoginInfomation;
  errorMessage: string;

  constructor(private service: LoginApiService,private router:Router,private http: HttpClient )  {
    
       this.loginInformation = {
           identifiant: '',     
       };

       this.errorMessage = '';

     
          console.log ("constructor");

          // const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };


        //   this.http.get<any>('https://partenaires-habilitations-qualif.beta.francetravail.fr/identification',
        //   // this.http.get<any>('https://partenaires-habilitations-qualif.beta.francetravail.fr',  
        //     { observe: 'response' }).subscribe((response: { headers: any; }) => {           


        //       console.log ("constructor2");


        //     // Accédez aux en-têtes HTTP de la réponse
        //     // const headers = response.headers;

        //     // Accéder aux en-têtes de la réponse


        //     // const headers: HttpHeaders = response.headers;


        //     // const headers: HttpHeaders = response.headers;


        //     // const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }; 
            
            
        //     // const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/html' }) };  
                      



        //     // Lire un en-tête spécifique

        //     // const contentType = headers.get('Content-Type');        
        //     // console.log('contentType: ', contentType);

        //     // const contentType: any | null = headers.get('Content-Type');        
        //     // console.log('contentType: ', contentType);


        //     // Lisez le header X-Forwarded-Login
        //     // const forwardedLogin = headers.get('X-Forwarded-Login');
        //     // const forwardedLogin: any | null = headers.get('X-Forwarded-Login');

        //     // Affichez le header dans la console ou effectuez d'autres traitements

        //     // console.log('X-Forwarded-Login: ', forwardedLogin);

        //  });

         console.log ("constructor3");

        // this.utilisateurForm.controls['identifiant'].setValue("e");


      //  this.utilisateurForm.controls['identifiant'].setValue("IPDU4060");

    //   this.utilisateurForm.controls['identifiant'].setValue("z");

      //  const bouton = document.getElementById('onValiderSelect');

      //   // Vérifiez si le bouton existe
      //   if (bouton) {
      //       // Créez un événement de clic
      //       const clicEvent = new MouseEvent('click', {
      //           bubbles: true,
      //           cancelable: true,
      //           view: window
      //       });

      //       // Déclenchez l'événement de clic sur le bouton
      //       bouton.dispatchEvent(clicEvent);
      //   } else {
      //       console.error('Le bouton spécifié est introuvable.');
      //   }



  }

  ngOnInit(): void { 

              // const bouton = document.getElementById('onValiderSelect');

              // // Vérifiez si le bouton existe
              // if (bouton) {
              //     // Créez un événement de clic
              //     const clicEvent = new MouseEvent('click', {
              //         bubbles: true,
              //         cancelable: true,
              //         view: window
              //     });

              //     // Déclenchez l'événement de clic sur le bouton
              //     bouton.dispatchEvent(clicEvent);
              // } else {
              //     console.error('Le bouton spécifié est introuvable.');
              // }


              this.getDataFromURL();

              this.getDataAndHeadersFromURL();

              // const url = 'https://partenaires-habilitations-qualif.beta.francetravail.fr/identification';
              // this.http.get(url, { responseType: 'text' }).subscribe(
              //     (data) => {
              //       console.log('Contenu HTML récupéré avec succès : ', data);
              //       // Vous pouvez maintenant utiliser le contenu HTML comme bon vous semble
              //     },
              //     (error) => {
              //       console.error('Une erreur s\'est produite : ', error);
              //     }


              //     const headers: HttpHeaders = Response.headers;


                
              // );




     
          // this.http.get<any>('https://partenaires-habilitations-qualif.beta.francetravail.fr/identification',
          //    { observe: 'response' }).subscribe((response: { headers: any; }) => {           

          //       // Accédez aux en-têtes HTTP de la réponse
          //       // const headers = response.headers;

          //       // Accéder aux en-têtes de la réponse
          //       const headers: HttpHeaders = response.headers;

          //       // Lire un en-tête spécifique
          //       // const contentType = headers.get('Content-Type');        
          //       // console.log('contentType: ', contentType);

          //       // Lisez le header X-Forwarded-Login
          //       const forwardedLogin = headers.get('X-Forwarded-Login');

          //       // Affichez le header dans la console ou effectuez d'autres traitements

          //       console.log('X-Forwarded-Login: ', forwardedLogin);

          //  });


      
          //   this.http.get<any>('https://localhost:4200/identification').subscribe(
          //     (response) => {
          //       // Accéder aux en-têtes de la réponse
          //       const headers: HttpHeaders = response.headers;
                
          //       // Lire un en-tête spécifique
          //       const contentType = headers.get('Content-Type');
        
          //       console.log('contentType: ', contentType);
        
        
          //      // Lisez le header X-Forwarded-Login
        
          //                 const forwardedLogin = headers.get('X-Forwarded-Login');
        
          //      // Affichez le header dans la console ou effectuez d'autres traitements
        
          //                 console.log('X-Forwarded-Login: ', forwardedLogin);
          //     },
          //     (error) => {
          //       console.error('Une erreur s\'est produite :', error);
          //     }
          // );






  }



  getDataFromURL() {
    const url = 'https://partenaires-habilitations-qualif.beta.francetravail.fr/identification';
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
  }


  getDataAndHeadersFromURL() {
    const url = 'https://partenaires-habilitations-qualif.beta.francetravail.fr/identification';
    this.http.get(url, { observe: 'response', responseType: 'text' }).subscribe(
      (response: HttpResponse<any>) => {
        // Récupérer les en-têtes de la réponse
        const headers = response.headers;
        console.log('En-têtes de la réponse : ', headers);

             // Lisez le header X-Forwarded-Login
        
                          const forwardedLogin = headers.get('X-Forwarded-Login');
        
               // Affichez le header dans la console ou effectuez d'autres traitements
        
                          console.log('X-Forwarded-Login: ', forwardedLogin);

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
  }

   

   

    onValider() {


      
            // this.http.get<any>('https://partenaires-habilitations-qualif.beta.francetravail.fr/identification',
            //    { observe: 'response' }).subscribe((response: { headers: any; }) => {

            // this.http.get<any>('https://partenaires-habilitations-qualif.beta.francetravail.fr',
            // { observe: 'response' }).subscribe((response: { headers: any; }) => {           

            // this.http.get<any>('http://localhost:4200/identification',
            //     { observe: 'response' }).subscribe((response: { headers: any; }) => {           


            //       // Accédez aux en-têtes HTTP de la réponse

            //       const headers = response.headers;

            //       // Lisez le header X-Forwarded-Login

            //       const forwardedLogin = headers.get('X-Forwarded-Login');

            //       // Affichez le header dans la console ou effectuez d'autres traitements

            //       console.log('X-Forwarded-Login: ', forwardedLogin);

            // });


          //   this.http.get<any>('https://partenaires-habilitations-qualif.beta.francetravail.fr').subscribe(
          //     (response) => {
          //       // Accéder aux en-têtes de la réponse
          //       const headers: HttpHeaders = response.headers;
                
          //       // Lire un en-tête spécifique
          //       const contentType = headers.get('Content-Type');
        
          //       console.log('contentType: ', contentType);
        
        
          //      // Lisez le header X-Forwarded-Login
        
          //                 const forwardedLogin = headers.get('X-Forwarded-Login');
        
          //      // Affichez le header dans la console ou effectuez d'autres traitements
        
          //                 console.log('X-Forwarded-Login: ', forwardedLogin);
          //     },
          //     (error) => {
          //       console.error('Une erreur s\'est produite :', error);
          //     }
          // );







      
             this.service.checkUtilisateurExistance(this.utilisateurForm.value)
                  .subscribe((utilisateurExists: Boolean) => {

                  if (utilisateurExists) {

                    localStorage.setItem('identifiantEdit', this.utilisateurForm.controls['identifiant'].value);   

                    this.identifiantEdit = localStorage.getItem('identifiantEdit');


                    console.log ('identifiantEdit2: ', this.identifiantEdit);
                
                    this.router.navigate(['/menu']);
                  } else {
                    this.errorMessage = `
                      Vous n'êtes pas habilité pour vous connecter sur l'application 'Ref_Client'
                    `;
                  }

             });

    }


    onConnect = (token: any, refreshToken: boolean) => {
      const idToken: any = jwtDecode(token['id_token']);
      const email = idToken.email;
      // let dgsd  = idToken.sub.toUpperCase();

      let dgsd  = idToken.sub;

      console.log ("dgsd: ", dgsd   )

    }

} 




// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })


// export class LoginComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
