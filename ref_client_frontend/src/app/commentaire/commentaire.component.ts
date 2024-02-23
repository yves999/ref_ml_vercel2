

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule  } from '@angular/forms';
// import { FileService } from './file.service';

// import { FormControl, FormGroup } from '@angular/forms'

import { CommentaireApiService } from './commentaire-api.service';
import {  Router } from '@angular/router';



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

        familleEdit:  any;

        societeEdit:  any;

        editNbFichesCommNonTraitee :any;

        fileLabel       = 'fileSelect';

        fichier : Blob | undefined ;

     


               
        expediteur: string = "noreply-ph@beta.pole-emploi.fr";
        destinataire: string = " ";   
        sujet: string = "Accusé de réception de votre message";
        message: string | undefined ;
        message2: string | undefined ;

        commentaireForm = new FormGroup({
          'selectedIdentifiant': new FormControl('', Validators.required),
          'selectedEmail': new FormControl('', Validators.required),
          'selectedNom': new FormControl('', Validators.required),
          'selectedPrenom': new FormControl('', Validators.required),
          'selectedFamille': new FormControl('', Validators.required),
          'selectedSociete': new FormControl('', Validators.required),
          'selectedComment': new FormControl('', Validators.required),          
          'selectedType': new FormControl('', Validators.required),
          'selectedChoix': new FormControl('', Validators.required)
        
          
         
        }); 


        
        

        Chaine_T: string = "";

        Chaine_U: string = "";


        T2: string = "";
 

        I: number = 0;
        J: number = 0;

        emailT: string = "";
        router: any;
        rechercheBackendData2: any;      

        // fileToLoad: File | undefined;

        fileToLoad!: File;

        fileSet = false;

      

       

        constructor(private service: CommentaireApiService) { }

        ngOnInit(): void {

          


          console.log ('fileLabel: ', this.fileLabel);

      

          this.identifiantEdit = localStorage.getItem('identifiantEdit');
          console.log ('identifiantEdit: ', this.identifiantEdit);
          this.commentaireForm.controls['selectedIdentifiant'].setValue(this.identifiantEdit);


          this.familleEdit = localStorage.getItem('familleEdit');
          console.log ('familleEdit: ', this.familleEdit);
          this.commentaireForm.controls['selectedFamille'].setValue(this.familleEdit);



          this.societeEdit = localStorage.getItem('societeEdit');
          console.log ('societeEdit: ', this.societeEdit);
          this.commentaireForm.controls['selectedSociete'].setValue(this.societeEdit);

          
          this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
          this.rechercheBackendData2 = res.data[0].compteur;
          console.log ('res.data.compteur: ', res.data[0].compteur);


          localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  

          this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
          console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

      })



//get Email

          this.service.getEmail(this.identifiantEdit).subscribe((res: any) => {
                  
              this.commentaireForm.controls['selectedEmail'].setValue(res.data[0].email);

              console.log ('res.data[0].email: ', res.data[0].email);

              this.emailT = res.data[0].email;

           })          
           
 //get Nom

          this.service.getNom(this.identifiantEdit).subscribe((res: any) => {
                  
              this.commentaireForm.controls['selectedNom'].setValue(res.data[0].nom);

              console.log ('res.data[0].nom: ', res.data[0].nom);

          })

 //get Prenom

          this.service.getPrenom(this.identifiantEdit).subscribe((res: any) => {
                  
            this.commentaireForm.controls['selectedPrenom'].setValue(res.data[0].prenom);

            console.log ('res.data[0].nomprenom: ', res.data[0].prenom);

          })


        }
               
     

        onFileSelect(fileData: any): void { this.fileSet = true; this.fileToLoad = fileData.target.files[0];
        
             console.log (' onFileSelect: ');
             console.log('this.fileToLoad:', this.fileToLoad  );
             console.log('this.fileToLoad.size :', this.fileToLoad.size  );

             this.commentaireForm.controls['selectedType'].setValue(this.fileToLoad.type);             
            //  fileData.target.files[0].arrayBuffer = null;

            this.service.uploadDataFile(this.fileToLoad).subscribe
            ( (res: any) => {  

                  console.log ('file_uploadDataFile: ', res.data);
              }  
            )   

        } 


        onValider() {


             
              if ((this.commentaireForm.controls['selectedFamille'].value ===  null) || (this.commentaireForm.controls['selectedFamille'].value ===  '') ) {
                alert( " Partenaire et Intitulé du contrat manquants");
                return;
              }

              if ((this.commentaireForm.controls['selectedSociete'].value ===  null) || (this.commentaireForm.controls['selectedSociete'].value ===  '') ) {
                alert( " Partenaire et Intitulé du contrat manquants");
                return;
              }

              if ((this.commentaireForm.controls['selectedComment'].value ===  null) || (this.commentaireForm.controls['selectedComment'].value ===  '') ) {
                alert( " Commentaire manquant");
                return;
              }

              this.VerifNul(this.commentaireForm.controls['selectedIdentifiant'].value);
              this.commentaireForm.controls['selectedIdentifiant'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedIdentifiant'].value);
              this.commentaireForm.controls['selectedIdentifiant'].setValue(this.Chaine_T);

              this.VerifNul(this.commentaireForm.controls['selectedEmail'].value);
              this.commentaireForm.controls['selectedEmail'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedEmail'].value);
              this.commentaireForm.controls['selectedEmail'].setValue(this.Chaine_T);

              this.VerifNul(this.commentaireForm.controls['selectedNom'].value);
              this.commentaireForm.controls['selectedNom'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedNom'].value);
              this.commentaireForm.controls['selectedNom'].setValue(this.Chaine_T);

              this.VerifNul(this.commentaireForm.controls['selectedPrenom'].value);
              this.commentaireForm.controls['selectedPrenom'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedPrenom'].value);
              this.commentaireForm.controls['selectedPrenom'].setValue(this.Chaine_T);

              this.VerifNul(this.commentaireForm.controls['selectedFamille'].value);
              this.commentaireForm.controls['selectedFamille'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedFamille'].value);
              this.commentaireForm.controls['selectedFamille'].setValue(this.Chaine_T);
              
              this.VerifNul(this.commentaireForm.controls['selectedSociete'].value);
              this.commentaireForm.controls['selectedSociete'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedSociete'].value);
              this.commentaireForm.controls['selectedSociete'].setValue(this.Chaine_T);

              this.VerifNul(this.commentaireForm.controls['selectedComment'].value);
              this.commentaireForm.controls['selectedComment'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedComment'].value);
              this.commentaireForm.controls['selectedComment'].setValue(this.Chaine_T);

              this.VerifNul(this.commentaireForm.controls['selectedType'].value);
              this.commentaireForm.controls['selectedType'].setValue(this.Chaine_U);
              this.Apostrophe(this.commentaireForm.controls['selectedType'].value);
              this.commentaireForm.controls['selectedType'].setValue(this.Chaine_T);


              // this.VerifNul(this.commentaireForm.controls['selectedChoix'].value);
              // this.commentaireForm.controls['selectedChoix'].setValue(this.Chaine_U);
              // this.Apostrophe(this.commentaireForm.controls['selectedChoix'].value);
              // this.commentaireForm.controls['selectedChoix'].setValue(this.Chaine_T);


              
              if (this.fileToLoad ) {


                      // this.service.uploadDataFile(this.fileToLoad).subscribe
                      // ({next: (res: any) => {  

                      //       console.log ('file_uploadDataFile: ', res.data);
                      //   }  
                      // })   

                     
                      // console.log ('file_uploadDataFile: ');


                      // this.service.uploadDataFile(this.fileToLoad).subscribe
                      // ( (res: any) => {  

                      //       console.log ('file_uploadDataFile: ', res.data);
                      //   }  
                      // )   



                      // if (this.fileToLoad ) {
               
                          this.successmsg = "La fiche 'Commentaire' concernée  est  créée"

                          this.service.createCommentaire(this.commentaireForm.value,this.fileToLoad).subscribe
                          ((res: resultCommentaire) => {
                            this.onAnnuler();
                          })
                      //  }    
              }
          

              alert( " La fiche 'Commentaire' concernée  est  créée");      
              
              
              this.message = "Bonjour,"+ "<BR><BR><BR>"
              + "Merci, nous venons de réceptionner votre courrier concernant la fiche :"+ "<BR><BR>"+
              this.familleEdit + "/"+this. societeEdit               
              +"<BR><BR><BR>"
                     
              this.message2 =   "Cordialement, "+ "<BR>" +
                                "L’équipe Relation Partenaire" 

              //  console.log ('this.message: ', this.message +  this.message2);

               this.destinataire = this.emailT;

              //  console.log (' this.destinataire: ',  this.destinataire);

               this.service.sendMail(this.expediteur,this.destinataire,this.sujet,this.message + this.message2).subscribe((res: any) => {})

               alert ("L'usager concerné va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
                       "l'accusé de réception de son message.")

                                
              // getRechercheNbFichesComNonTraitee


               this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
                          this.rechercheBackendData2 = res.data[0].compteur;
                          console.log ('res.data.compteur: ', res.data[0].compteur);
                    
                    
                            localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
                    
                            this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
                            console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);
                    
                })


               

      
        }

        




      

        onAnnuler() {  
          
                // this.commentaireForm.reset();

                this.commentaireForm.controls['selectedComment'].setValue("");

                this.commentaireForm.controls['selectedChoix'].setValue("");


               


        }


        
        // Place dans une chaine de caractères deux guillemets à la place d'une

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
      
              // console.log (' J: ', this.Chaine_T);
        } 

// Vérifie si une chaine de caractères est vide

VerifNul(Chaine_U: any) {

  //   console.log (' Chaine_U: ', Chaine_U);

  // if (Chaine_U.length === 0) {

  if (Chaine_U === null) {

    this.Chaine_U = " ";

  }
  else {

    this.Chaine_U = Chaine_U;

  }

 // console.log (' this.Chaine_U: ', this.Chaine_U);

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
