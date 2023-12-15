

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CommentaireApiService } from './commentaire-api.service';

interface CommentaireBackendData {
  commentaire:string;
}


interface resultCommentaire{
  data: CommentaireBackendData[];
  message: string;
}


@Component({
  selector: 'app-commentaire',
  templateUrl: './commentaire.component.html',
  styleUrls: ['./commentaire.component.scss']
})




export class CommentaireComponent implements OnInit {

        commentaireBackendData: CommentaireBackendData[] =[];

        successmsg: string = "";
        errormsg: string = "";

        identifiantEdit:  any;


        
        expediteur: string = "noreply-ph@beta.pole-emploi.fr";
        destinataire: string = " ";   
        sujet: string = "Accusé de réception de votre message";
        message: string | undefined ;
        message2: string | undefined ;








        commentaireForm = new FormGroup({
          'selectedIdentifiant': new FormControl('', Validators.required),
          'selectedEmail': new FormControl('', Validators.required),
          'selectedComment': new FormControl('', Validators.required),            
        }); 

        Chaine_T: string = "";
        T2: string = "";
 

        I: number = 0;
        J: number = 0;

        emailT: string = "";



        

       

        constructor(private service: CommentaireApiService) { }

        ngOnInit(): void {

          this.identifiantEdit = localStorage.getItem('identifiantEdit');
          console.log ('identifiantEdit: ', this.identifiantEdit);
          this.commentaireForm.controls['selectedIdentifiant'].setValue(this.identifiantEdit);

          //get Email

          this.service.getEmail(this.identifiantEdit).subscribe((res: any) => {
                  
              this.commentaireForm.controls['selectedEmail'].setValue(res.data[0].email);

              console.log ('res.data[0].email: ', res.data[0].email);

              this.emailT = res.data[0].email;

           })

          
          

        }


        


        onValider() {

              if ((this.commentaireForm.controls['selectedComment'].value ===  null) || (this.commentaireForm.controls['selectedComment'].value ===  '') ) {
                alert( " Commentaire manquant");
                return;
              }

              this.Apostrophe(this.commentaireForm.controls['selectedComment'].value);
              this.commentaireForm.controls['selectedComment'].setValue(this.Chaine_T);
            

              this.successmsg = "La fiche 'Commentaire' concernée  est  créée"
              this.service.createCommentaire(this.commentaireForm.value).subscribe((res: resultCommentaire) => {
                            this.onAnnuler();
              })

              // alert( " La fiche 'Commentaire' concernée  est  créée");      
              
              
              this.message = "Bonjour,"+ "<BR><BR><BR>"
              + "Nous avons reçu votre message."+"<BR><BR><BR>"
                     
              this.message2 =   "Cordialement, "+ "<BR>" +
                                "L’équipe Relation Partenaire" 

               console.log ('this.message: ', this.message +  this.message2);

               this.destinataire = this.emailT;

               console.log (' this.destinataire: ',  this.destinataire);

               this.service.sendMail(this.expediteur,this.destinataire,this.sujet,this.message + this.message2).subscribe((res: any) => {})

              //  alert ("L'usager " + res.data[0].prenom + " " + res.data[0].nom + " va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
              //  "son mot de passe oublié.")

               alert ("L'usager concerné va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
                       "l'accusé de réception de son message.")






      
        }

        




      

        onAnnuler() {  
          
                // this.commentaireForm.reset();

                this.commentaireForm.controls['selectedComment'].setValue("");

        }




        Apostrophe(Chaine_T: any) {

    
          this.T2 = " ";
      
          this.I = 0;
          this.J = 0;
      
     
          
      
          this.J = Chaine_T.length;
      
         
      
          while (this.I < (this.J + 1)) {
              if (Chaine_T.substr(this.I, 1) ===  "'") {
                    this.T2 = this.T2 + "'" + "'"
              }
              else {
                    this.T2 = this.T2 + Chaine_T.substr(this.I, 1)
              }
              this.I++
             
          }
        
       
        
              this.Chaine_T = this.T2.trim()
      
              console.log (' J: ', this.Chaine_T);
        } 



      






}










// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-commentaire',
//   templateUrl: './commentaire.component.html',
//   styleUrls: ['./commentaire.component.scss']
// })
// export class CommentaireComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
