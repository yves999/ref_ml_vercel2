import { Component, OnInit } from '@angular/core'
import { UntypedFormControl, UntypedFormGroup, Validators, ReactiveFormsModule  } from '@angular/forms';

import { CommentaireApiService } from './commentaire-api.service';
import {  Router } from '@angular/router';
// import { timeStamp } from 'console';
import { environment } from 'src/environments/environment';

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

        statutBackendData: any[] =[];

        commentaireBackendData: CommentaireBackendData[] =[];
        host = environment.backendConfiguration.HOST;

        successmsg: string = "";
        errormsg: string = "";

        identifiantEdit:  any;
        nom: string | undefined;
        prenom : string | undefined;

        familleEdit:  any;
        societeEdit:  any;

        editNbFichesCommNonTraitee :any;

        fileLabel       = 'fileSelect';

        fichier : Blob | undefined ;

        commentaireNomPj : any;

        commentairePjBackendData: any[] =[];

               
        expediteur: string = "noreply-ph@beta.francetravail.fr";
        destinataire: string = " ";   
        sujet: string = "Accusé de réception de votre message";
        message: string | undefined ;
        message2: string | undefined ;

        commentaireForm = new UntypedFormGroup({
              'selectedIdentifiant': new UntypedFormControl('', Validators.required),
              'selectedEmail': new UntypedFormControl('', Validators.required),
              'selectedNom': new UntypedFormControl('', Validators.required),
              'selectedPrenom': new UntypedFormControl('', Validators.required),
              'selectedFamille': new UntypedFormControl('', Validators.required),
              'selectedSociete': new UntypedFormControl('', Validators.required),
              'selectedComment': new UntypedFormControl('', Validators.required),          
              'selectedType': new UntypedFormControl('', Validators.required),
              'selectedChoix': new UntypedFormControl('', Validators.required),
              'selectedId': new UntypedFormControl('', Validators.required),
              'selectedCommentairePj': new UntypedFormControl('', Validators.required)          
        }); 


        Chaine_T: string = "";
        Chaine_U: string = "";
        T2: string = "";

        idCommentaire: any;
        commentaireIdPj: any; 

        I: number = 0;
        J: number = 0;      

        emailT: string = "";
        router: any;
        rechercheBackendData2: any;  

        // fileToLoad: File | undefined;
        fileToLoad!: File;
        fileToLoad2: any[] =[];

        bFileToLoad: boolean | undefined;
        fileSet = false;       

        constructor(private service: CommentaireApiService) { }

        // ngOnInit()    
        // permet d'initialiser le programme

        ngOnInit(): void {          

          // console.log ("Déposer un commentaire");
          
          this.service.remplissageHistoriquePage("Déposer un commentaire").subscribe
          ((res: any) => {
              // console.log ('resRemplissageHistoriquePage2: ' + res);                        
          })  //remplissageHistoriquePage  
        
          // console.log ('fileLabel: ', this.fileLabel);      

          this.identifiantEdit = localStorage.getItem('identifiantEdit');


          this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
                this.statutBackendData = res.data;

                // console.log ('res.data[0].statut: ', (res.data[0].statut));      

                // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
                        
                // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

           })






          // console.log ('identifiantEdit: ', this.identifiantEdit);
          this.commentaireForm.controls['selectedIdentifiant'].setValue(this.identifiantEdit);

             this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Déposer un commentaire: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Déposer un commentaire: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
             }) // getNomPrenom   


          this.familleEdit = localStorage.getItem('familleEdit');
          // console.log ('familleEdit: ', this.familleEdit);
          this.commentaireForm.controls['selectedFamille'].setValue(this.familleEdit);

          this.societeEdit = localStorage.getItem('societeEdit');
          // console.log ('societeEdit: ', this.societeEdit);
          this.commentaireForm.controls['selectedSociete'].setValue(this.societeEdit);

          // getRechercheNbFichesComNonTraitee
          
          this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
               this.rechercheBackendData2 = res.data[0].compteur;
            
                localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
                this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
                // console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);  

           }) // getRechercheNbFichesComNonTraitee

           //get Email

          this.service.getEmail(this.identifiantEdit).subscribe((res: any) => {                  
              this.commentaireForm.controls['selectedEmail'].setValue(res.data[0].email);          
              this.emailT = res.data[0].email;

           }) //get Email     
           
          //get Nom

          this.service.getNom(this.identifiantEdit).subscribe((res: any) => {
                  
              this.commentaireForm.controls['selectedNom'].setValue(res.data[0].nom);
              //  console.log ('res.data[0].nom: ', res.data[0].nom);

          })  //get Nom

          //get Prenom

          this.service.getPrenom(this.identifiantEdit).subscribe((res: any) => {                  
            this.commentaireForm.controls['selectedPrenom'].setValue(res.data[0].prenom);
          }) //get Prenom

        } // ngOnInit()             

        // onFileSelect(fileData: any): void { this.fileSet = true; this.fileToLoad = fileData.target.files[0];

         onFileSelect(fileData: any): void { this.fileSet = true; this.fileToLoad2 = fileData.target.files;   
        
              // console.log (' onFileSelect: ');     

            if (this.fileToLoad2) {
              for (let i = 0; i < this.fileToLoad2.length; i++) {
                const file = this.fileToLoad2[i];
                console.log('Nom du fichier:', file.name);
                console.log('Taille du fichier:', file.size, 'octets');
                console.log('Type MIME du fichier:', file.type);
                // Vous pouvez effectuer d'autres opérations sur le fichier ici
              }
            }

        }   // onFileSelect

  // onValider
  // permet d'envoyer le commentaire du contrat en question, aux administrateurs du site 'Ref_client'

   onValider () {

           this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Validation d'un commentaire: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Validation d'un commentaire: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })      

             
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

                //  console.log (' onValider: ');
                //  console.log('this.fileToLoad2:', this.fileToLoad2  );

          if (this.fileToLoad2 ) {

              //  console.log ('createCommentaire: ');
                                        
              this.service.createCommentaire(this.commentaireForm.value).subscribe((res: resultCommentaire) => {                

                   this.service.getMaxCommentaire().subscribe( (res: any) => {

                        // console.log ('getMaxCommentaire2 ');

                        this.idCommentaire = res.data[0].max2; 

                        // console.log ('this.idCommentaire: ', this.idCommentaire);  
                        // console.log ('createCommentairePj ');

                        this.commentaireForm.controls['selectedId'].setValue(this.idCommentaire);
                                        
                        for (let i = 0; i < this.fileToLoad2.length; i++) 

                        {

                              const file = this.fileToLoad2[i];
                            
                              // console.log('i:', i);
                              // console.log('Nom du fichier:', file.name);
                              // console.log('Taille du fichier:', file.size, 'octets');
                              // console.log('Type MIME du fichier:', file.type);                              
                              // console.log ('createCommentairePj ');

                              this.service.createCommentairePj(file, this.idCommentaire).subscribe
                                ((res: resultCommentaire) => {

                                    // console.log ('createCommentairePj2');
                                    this.onAnnuler();
                              })

                          }

                          // console.log ('allFieldsCommentairePj');   
                          // console.log ('this.idCommentaire_allFieldsCommentairePj: ', this.idCommentaire); 
                          // this.service.allFieldsCommentairePj(this.idCommentaire).subscribe((res:  any) => {
                          // console.log ('allFieldsCommentairePj2');  
                          //     this.commentairePjBackendData = res.data;
                          //     console.log('this.commentairePjBackendData: ',   this.commentairePjBackendData);
                          //     console.log('res.data: ',  res.data);
                          //  })                           
                          
                   }) // getMaxCommentaire()
               
              })  // createCommentaire

          }  // if (this.fileToLoad2 )


          // this.service.getMaxCommentaire().subscribe( (res: any) =>
          // {

          //      console.log ('getMaxCommentaire4 ');
          //       this.idCommentaire = res.data[0].max2; 

          //       console.log ('this.idCommentaire: ', this.idCommentaire); 

          //       this.service.allFieldsCommentairePj(this.idCommentaire).subscribe((res:  any) => {
          //            this.commentairePjBackendData = res.data;
          //            console.log ('this.idCommentaire_getMaxCommentaire4: ', this.idCommentaire); 
          //            console.log('this.commentairePjBackendData: ',   this.commentairePjBackendData);
          //            console.log('res.data: ',  res.data);
          //         })
          //  })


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
                          // console.log ('res.data.compteur: ', res.data[0].compteur);
                    
                    
                            localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
                    
                            this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
                            // console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

               }) // getRechercheNbFichesComNonTraitee


            
              //  const bouton = document.getElementById('onAfficherSelect');

              //  console.log ('bouton: ' + bouton);
       
              //    // Vérifiez si le bouton existe
              //    if (bouton) {
              //      // Créez un événement de clic
              //      console.log ('bouton2: ' + bouton);
       
              //      const clicEvent = new MouseEvent('click', {
              //          bubbles: true,
              //          cancelable: true,
              //          view: window
              //      });
       
              //      // Déclenchez l'événement de clic sur le bouton
              //      bouton.dispatchEvent(clicEvent);
              //    } else {
              //      console.error('Le bouton spécifié est introuvable.');
              //    }
             
    } //  onValider ()   


    // getSelectedCommentairePj(event:any){

    //   this.commentaireForm.controls['selectedCommentairePj'].setValue(event.target.value);
    //    console.log ('this.idCommentaire: ', this.idCommentaire);

    //    this.commentaireNomPj =  this.commentaireForm.controls['selectedCommentairePj'].value; 

    //    this.VerifNul(this.commentaireNomPj);
    //    this.commentaireNomPj  = this.Chaine_U;
    //    this.Apostrophe(this.commentaireNomPj);
    //    this.commentaireNomPj  = this.Chaine_T;

    //    console.log (' this.commentaireNomPj : ',  this.commentaireNomPj);

    //         this.service.getRecherchCommentaireIdPj( this.commentaireNomPj,  this.idCommentaire).subscribe((res: any) => {
    //               //  this.commentairePjBackendData2 = res.data;

    //               //   console.log ('this.commentairePjBackendData2: ', this.commentairePjBackendData2);
                   
    //                 this.commentaireIdPj =  res.data[0].id;
                   
    //                 console.log ('this.commentaireIdPj: ', this.commentaireIdPj);
    //        })
     
    //  }

    //  effacer()
    // Effacement de toutes les pièces jointes

    effacer() {

      if (confirm("Confirmez-vous l'effacement ?")) {

          this.service.deleteCommentairePj(this.idCommentaire).subscribe((res: any) => {  

                    this.onAnnuler();                

                    let idCom = 0;

                    this.service.allFieldsCommentairePj(idCom).subscribe((res:  any) => {
                      this.commentairePjBackendData = res.data;
                      // console.log('this.commentairePjBackendData: ',   this.commentairePjBackendData);
                      // console.log('res.data: ',  res.data);

                    }) // this.service.allFieldsCommentairePj(idCom)

                  this.commentaireIdPj =  null;

                  alert( "Toutes les pièces jointes ont été effacées");             

          }); //  this.service.deleteCommentairePj(this.idCommentaire)

      }  

  }   //  effacer()


// getSelectedCommentairePj

getSelectedCommentairePj(event:any){

  this.commentaireForm.controls['selectedCommentairePj'].setValue(event.target.value);
   console.log ('this.idCommentaire: ', this.idCommentaire);

   this.commentaireNomPj =  this.commentaireForm.controls['selectedCommentairePj'].value; 

  //  this.commentaireNomPj =  event.target.value; 

   this.VerifNul(this.commentaireNomPj);
   this.commentaireNomPj  = this.Chaine_U;
   this.Apostrophe(this.commentaireNomPj);
   this.commentaireNomPj  = this.Chaine_T;

  //  console.log (' this.commentaireNomPj : ',  this.commentaireNomPj);

      this.service.getRecherchCommentaireIdPj( this.commentaireNomPj,  this.idCommentaire).subscribe((res: any) => {
              //  this.commentairePjBackendData2 = res.data;

              //   console.log ('this.commentairePjBackendData2: ', this.commentairePjBackendData2);
               
                this.commentaireIdPj =  res.data[0].id;
               
                // console.log ('this.commentaireIdPj: ', this.commentaireIdPj);

       }) // this.service.getRecherchCommentaireIdPj
 
 } // getSelectedCommentairePj(event:any)
    
        
      // onAnnuler()
      // permet de mettre à blanc les rubriques du formulaire 'Déposer un commentaire'

        onAnnuler() {  
               
              this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                      this.nom = (res.data[0].nom);          
                      this.prenom = (res.data[0].prenom);                                    
                      const now = new Date();
                      const dateFr = now.toLocaleString('fr-FR', {
                        dateStyle: 'short',
                        timeStyle: 'short'
                      });                   
                      console.log ("Annuler Déposer un commentaire: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                      this.service.remplissageJournalLog("Annuler Déposer un commentaire: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                          ((res: any) => {
                          // console.log ('resRemplissageHistoriquePage: ' , res);                        
                      })  //remplissageHistoriquePage                
                })         
                
                // this.commentaireForm.reset();

                this.commentaireForm.controls['selectedCommentairePj'].setValue("");

                this.commentaireForm.controls['selectedComment'].setValue("");

                this.commentaireForm.controls['selectedChoix'].setValue("");

        } // onAnnuler()


    //  onAfficher()

        onAfficher() {  
          
                // this.service.getMaxCommentaire().subscribe( (res: any) =>
                // {

                //     console.log ('getMaxCommentaire4 ');
                //       this.idCommentaire = res.data[0].max2; 

                //       console.log ('this.idCommentaire: ', this.idCommentaire); 

                //       this.service.allFieldsCommentairePj(this.idCommentaire).subscribe((res:  any) => {
                //           this.commentairePjBackendData = res.data;
                //           console.log ('this.idCommentaire_getMaxCommentaire4: ', this.idCommentaire); 
                //           console.log('this.commentairePjBackendData: ',   this.commentairePjBackendData);
                //           console.log('res.data: ',  res.data);
                //         })
                //  })

                // this.commentaireForm.controls['selectedId'];                 
                // console.log ('this.idCommentaire: ', this.idCommentaire); 

                this.service.allFieldsCommentairePj(this.idCommentaire).subscribe((res:  any) => {
                     this.commentairePjBackendData = res.data;
                    // console.log ('this.idCommentaire_getMaxCommentaire4: ', this.idCommentaire); 
                    // console.log('this.commentairePjBackendData: ',   this.commentairePjBackendData);
                    // console.log('res.data: ',  res.data);
                 });    

                 alert( "Utilisez la liste déroulante pour les afficher ");

         } //  onAfficher()
        
       
        // Apostrophe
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

        }   // Apostrophe
    
    // VerifNul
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

    } // VerifNul

} // export class CommentaireComponent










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
