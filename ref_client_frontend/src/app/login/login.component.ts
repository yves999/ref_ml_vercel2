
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

  utilisateurForm = new UntypedFormGroup({
    'identifiant': new UntypedFormControl('', Validators.required)     
  });

  
  
  identifiantEdit:  any;  
   

  loginInformation: LoginInfomation;
  errorMessage: string;

  constructor(private service: LoginApiService,private router:Router,private http: HttpClient )  {
    
       this.loginInformation = {
           identifiant: '',     
       };

       this.errorMessage = '';    



  }

  ngOnInit(): void {           

              console.log('getDataFromURL ');

              this.getDataFromURL();

              console.log('getDataAndHeadersFromURL() ');

              this.getDataAndHeadersFromURL();

              this.getDataAndHeadersFromURLProd();

         

  }


  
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

  getDataAndHeadersFromURLProd() {
    const url = 'https://partenaires-habilitations.beta.francetravail.fr/identification';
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

                          console.log ('bouton: ', bouton);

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

      
             this.service.checkUtilisateurExistance(this.utilisateurForm.value)
                  .subscribe((utilisateurExists: Boolean) => {

                  if (utilisateurExists) {

                    localStorage.setItem('identifiantEdit', this.utilisateurForm.controls['identifiant'].value);   

                    this.identifiantEdit = localStorage.getItem('identifiantEdit');


                    console.log ('identifiantEdit2: ', this.identifiantEdit);
                
                    this.router.navigate(['/menu']);
                  } else {
                    this.errorMessage = `
                      Vous n'êtes pas habilité pour vous connecter avec l'application 'Ref_Client'
                    `;
                  }

             });

    }


    // onConnect = (token: any, refreshToken: boolean) => {
    //   const idToken: any = jwtDecode(token['id_token']);
    //   const email = idToken.email;
    //   // let dgsd  = idToken.sub.toUpperCase();

    //   let dgsd  = idToken.sub;

    //   console.log ("dgsd: ", dgsd   )

    // }

    

} 


