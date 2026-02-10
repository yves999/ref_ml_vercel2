

import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IdentificationInfomation } from '@sharedModels/identification.models';
import { IdentificationApiService } from './identification-api.service';

//  const env = require('../../config/env.js');

@Component({
  selector: 'app-identification',
  templateUrl: './identification.component.html',
  styleUrls: ['./identification.component.scss']
})

 export class IdentificationComponent implements OnInit {
  
  //  mailHost: string = 'vipsmtphub2.sip91.pole-emploi.intra';
  //  mailPort: string = '25';


  //  noreply-ph@beta.francetravail.fr
  //  expediteur: string = "Ref_Client@francetravail.fr";
   expediteur: string = "noreply-ph@beta.francetravail.fr";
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

    utilisateurForm = new UntypedFormGroup({
      'identifiant': new UntypedFormControl('', Validators.required),
      'motDePasse': new UntypedFormControl('', Validators.required),
    });


    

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

    // onMotPasseOublie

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

    } // onMotPasseOublie


       
    consultationRefClient() {

     

      localStorage.setItem('identifiantEdit', 'a');   

      this.identifiantEdit = localStorage.getItem('identifiantEdit');


      console.log ('identifiantEdit: ', this.identifiantEdit);

      this.router.navigate(['/menu']);
    }


}
