

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
<<<<<<< HEAD
import { IdentificationInfomation } from '@sharedModels/identification.models';
import { IdentificationApiService } from './identification-api.service';

//  const env = require('../../config/env.js');
=======
import { IdentificationInfomation } from '@sharedModels/identification.model';
import { Observable, switchMap } from 'rxjs';
import { IdentificationApiService } from './identification-api.service';

>>>>>>> backup

@Component({
  selector: 'app-identification',
  templateUrl: './identification.component.html',
  styleUrls: ['./identification.component.scss']
})

 export class IdentificationComponent implements OnInit {
<<<<<<< HEAD
  
  //  mailHost: string = 'vipsmtphub2.sip91.pole-emploi.intra';
  //  mailPort: string = '25';


  //  noreply-ph@beta.pole-emploi.fr
  //  expediteur: string = "Ref_Client@pole-emploi.fr";
   expediteur: string = "noreply-ph@beta.pole-emploi.fr";
   destinataire: string = " ";   
   sujet: string = "Votre mot de passe oublié";
   message: string | undefined ;
   message2: string | undefined ;

   identifiantEdit:  any;

   
   

  identificationInformation: IdentificationInfomation;
  errorMessage: string;

  constructor(
    private service: IdentificationApiService,
    private router:Router
  )  {
    this.identificationInformation = {
      identifiant: '',
      motDePasse: '',
    };

    this.errorMessage = '';
  }

  ngOnInit(): void { }

    utilisateurForm = new FormGroup({
=======

  identificationInformation: IdentificationInfomation;


  constructor(private service: IdentificationApiService, private router:Router)  {
        this.identificationInformation = {
            identifiant: '',
            motDePasse: '',
        };
  }




  
    ngOnInit(): void { }

    readData: any;
    errormsg: any;
    data: any;

    userForm = new FormGroup({
>>>>>>> backup
      'identifiant': new FormControl('', Validators.required),
      'motDePasse': new FormControl('', Validators.required),
    });

<<<<<<< HEAD
    onValider() {
      this.service.checkUtilisateurExistance(this.utilisateurForm.value)
        .subscribe((utilisateurExists: Boolean) => {
        if (utilisateurExists) {

          localStorage.setItem('identifiantEdit', this.utilisateurForm.controls['identifiant'].value);   

          this.identifiantEdit = localStorage.getItem('identifiantEdit');


          console.log ('identifiantEdit: ', this.identifiantEdit);
      
          this.router.navigate(['/menu']);
        } else {
          this.errorMessage = `
            Les informations que vous avez entrées sont erronées.
            Veuillez les ressaisir.
          `;
        }
      });
    }

    onAnnuler() {
      if (this.utilisateurForm.valid) {
        this.utilisateurForm.reset();
      }
    }

    onMotPasseOublie() {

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

                alert ("L'usager " + res.data[0].prenom + " " + res.data[0].nom + " va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
                        "son mot de passe oublié.")
            })

    }


       
    consultationRefClient() {

     

      localStorage.setItem('identifiantEdit', 'a');   

      this.identifiantEdit = localStorage.getItem('identifiantEdit');


      console.log ('identifiantEdit: ', this.identifiantEdit);

      this.router.navigate(['/menu']);
    }


}
=======

    onValider() {
        this.service.compteur(this.userForm.value).subscribe((res: { data: any; }) => {
          this.readData = res.data;
                
          if (res.data[0].Compteur === 1 ) {
              this.router.navigate(['/referentiel']);
          }
          else {
            this.errormsg = 'Les informations que vous avez entrées sont erronées. Veuillez les ressaisir.';
          }
        });
    }

   

    onAnnuler() {
             
      if (this.userForm.valid) {
        console.log("Form Submitted!");
        this.userForm.reset();
      }
      
    }


}





// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-identification',
//   templateUrl: './identification.component.html',
//   styleUrls: ['./identification.component.scss']
// })
// export class IdentificationComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
>>>>>>> backup
