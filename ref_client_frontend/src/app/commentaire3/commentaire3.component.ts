

import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Commentaire3ApiService } from './commentaire3-api.service';
import {  Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-commentaire3',
  templateUrl: './commentaire3.component.html',
  styleUrls: ['./commentaire3.component.scss']
})

export class Commentaire3Component implements OnInit {

       
        commentairePjBackendData: any[] =[];

        commentairePjBackendData2: any[] =[];

        commentaireBackendData: any[] =[];
        host = environment.backendConfiguration.HOST;
        successmsg: string = "";
        errormsg: string = "";

        identifiantEdit:  any;
        editCommentaireId:  any;
        commentaireIdPj:  any;

        familleEdit:  any;
        societeEdit:  any;

        editNbFichesCommNonTraitee :any;

        identifiantChoix:  any;

        identifiantFile:  any;

        identifiantId:  any;

        commentaireNomPj : any;



        commentaireForm = new UntypedFormGroup({

          'selectedId': new UntypedFormControl('', Validators.required),
          'selectedIdentifiant': new UntypedFormControl('', Validators.required),
          'selectedEmail': new UntypedFormControl('', Validators.required),
          'selectedNom': new UntypedFormControl('', Validators.required),
          'selectedPrenom': new UntypedFormControl('', Validators.required),
          'selectedmailIdentifiant': new UntypedFormControl('', Validators.required),
          'selectedFamille': new UntypedFormControl('', Validators.required),
          'selectedSociete': new UntypedFormControl('', Validators.required),
          'selectedDateEmission': new UntypedFormControl('', Validators.required),  
          'selectedComment': new UntypedFormControl('', Validators.required),  
          'selectedChoix': new UntypedFormControl('', Validators.required),
          'selectedFile': new UntypedFormControl('', Validators.required),
          'selectedTypeMimePieceJointe': new UntypedFormControl('', Validators.required),
          'selectedReponse': new UntypedFormControl('', Validators.required),  
          'selectedDateReponse': new UntypedFormControl('', Validators.required),          
          'selectedNomReponse': new UntypedFormControl('', Validators.required), 
          'selectedPrenomReponse': new UntypedFormControl('', Validators.required),  
          'selectedCommentairePj': new UntypedFormControl('', Validators.required)
         
        }); 


        Chaine_T: string = "";
        Chaine_U: string = "";
        T2: string = "";


        I: number = 0;
        J: number = 0;

        emailT: string = "";
        router: any;

        dateEmission: string = ""; 
        dateReponse: string = ""; 


        
        
        expediteur: string = "noreply-ph@beta.pole-emploi.fr";
        destinataire: string = " ";   
        // sujet: string = "Accusé de réception de votre message";
        sujet: string = " ";  
        message: string | undefined ;
        message2: string | undefined ;


        rechercheBackendData2: any;







      constructor(private service: Commentaire3ApiService) { }

      ngOnInit(): void {


                  
              this.service.remplissageHistoriquePage("Fiche d'un commentaire").subscribe
              ((res: any) => {
                  console.log ('resRemplissageHistoriquePage: ' + res);                        
              })  //remplissageHistoriquePage  
        


              // this.identifiantChoix = this.commentaireForm.controls['selectedChoix'].value;

              //  console.log (' this.identifiantChoix: ',  this.identifiantChoix.value);

              //  console.log (' this.identifiantChoix2: ',  this.identifiantChoix);

              // allFieldsCommentairePj


              this.identifiantEdit = localStorage.getItem('identifiantEdit');
              console.log ('identifiantEdit: ', this.identifiantEdit);

            
              this.editCommentaireId = localStorage.getItem('commentaireId'); 
              console.log ('editCommentaireId: ', this.editCommentaireId);


              
             this.service.allFieldsCommentairePj(this.editCommentaireId).subscribe((res:  any) => {
                 this.commentairePjBackendData = res.data;
               //  console.log('this.commentairePjBackendData: ',   this.commentairePjBackendData);
             })


    // getRechercheNbFichesComNonTraitee


              this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
                this.rechercheBackendData2 = res.data[0].compteur;
                console.log ('res.data.compteur: ', res.data[0].compteur);
          
          
                  localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
          
                  this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
                  console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);
          
              })
          




              //getInformationCommentaire

              this.service.getInformationCommentaire(this.editCommentaireId).subscribe((res: any) => {
                            
                this.commentaireForm.controls['selectedId'].setValue(res.data[0].id);
                console.log ('res.data[0].id: ', res.data[0].id);

                this.identifiantId = res.data[0].id;

                this.commentaireForm.controls['selectedNom'].setValue(res.data[0].nomIdentifiant);
                console.log ('res.data[0].nomIdentifiant: ', res.data[0].nomIdentifiant);

                this.commentaireForm.controls['selectedPrenom'].setValue(res.data[0].prenomIdentifiant);
                console.log ('res.data[0].prenomIdentifiant: ', res.data[0].prenomIdentifiant);

                this.commentaireForm.controls['selectedFamille'].setValue(res.data[0].famille);
                console.log ('res.data[0].famille: ', res.data[0].famille);

                this.commentaireForm.controls['selectedSociete'].setValue(res.data[0].societe);
                console.log ('res.data[0].societe: ', res.data[0].societe);                

                this.commentaireForm.controls['selectedDateEmission'].setValue(res.data[0].dateIdentifiant);
                console.log ('res.data[0].dateIdentifiant: ', res.data[0].dateIdentifiant);

                this.dateEmission = res.data[0].dateIdentifiant;

                this.commentaireForm.controls['selectedComment'].setValue(res.data[0].commentaire);
                console.log ('res.data[0].commentaire: ', res.data[0].commentaire);

                this.commentaireForm.controls['selectedChoix'].setValue(res.data[0].nomPieceJointe);
                console.log ('res.data[0].nomPieceJointe: ', res.data[0].nomPieceJointe);
                
                this.identifiantChoix = res.data[0].nomPieceJointe;
                
                // this.commentaireForm.controls['selectedFile'].setValue(res.data[0].pieceJointe);
                // console.log ('res.data[0].pieceJointe: ', res.data[0].pieceJointe);

                // this.identifiantFile = res.data[0].pieceJointe;

                this.commentaireForm.controls['selectedReponse'].setValue(res.data[0].reponse);
                console.log ('res.data[0].reponse: ', res.data[0].reponse);

                this.commentaireForm.controls['selectedDateReponse'].setValue(res.data[0].dateIdentifiant2);
                console.log ('res.data[0].dateIdentifiant2: ', res.data[0].dateIdentifiant2);

                this.dateReponse = res.data[0].dateIdentifiant2;


                // this.commentaireForm.controls['selectedNomReponse'].setValue(res.data[0].nomIdentifiant2);
                // console.log ('res.data[0].nomIdentifiant2: ', res.data[0].nomIdentifiant2);

                // this.commentaireForm.controls['selectedPrenomReponse'].setValue(res.data[0].prenomIdentifiant2);
                // console.log ('res.data[0].prenomIdentifiant2: ', res.data[0].prenomIdentifiant2);               
                
                // this.dateReponse = this.dateReponse;                


            }) 

            this.service.getInformationCommentaireIdentifiant2(this.identifiantEdit).subscribe((res2: any) => {
              this.commentaireForm.controls['selectedNomReponse'].setValue(res2.data[0].nom);
              console.log ('res.data[0].nom: ', res2.data[0].nom);
        
              this.commentaireForm.controls['selectedPrenomReponse'].setValue(res2.data[0].prenom);
              console.log ('res.data[0].prenom: ', res2.data[0].prenom);
            })       

            this.commentaireNomPj =  this.commentaireForm.controls['selectedCommentairePj'];

            console.log (' this.commentaireNomPj : ',  this.commentaireNomPj);
   
            //  this.service.getRecherchCommentaireIdPj( this.commentaireNomPj,  this.editCommentaireId).subscribe((res: any) => {
            //          this.commentairePjBackendData = res.data;
                     
            //         this.commentaireIdPj =  res.data[0].id;
                     
            //          console.log ('this.commentaireIdPj: ', this.commentaireIdPj);
            //  })


      }


      // getSelectedCommentairePj(event:any){
      //   this.commentaireForm.controls['selectedCommentairePj'].setValue(event.target.value);
       
      // }

      
      getSelectedCommentairePj(event:any){

        this.commentaireForm.controls['selectedCommentairePj'].setValue(event.target.value);
         console.log ('this.editCommentaireId: ', this.editCommentaireId);

         this.commentaireNomPj =  this.commentaireForm.controls['selectedCommentairePj'].value; 

         this.VerifNul(this.commentaireNomPj);
         this.commentaireNomPj  = this.Chaine_U;
         this.Apostrophe(this.commentaireNomPj);
         this.commentaireNomPj  = this.Chaine_T;



         console.log (' this.commentaireNomPj : ',  this.commentaireNomPj);

              this.service.getRecherchCommentaireIdPj( this.commentaireNomPj,  this.editCommentaireId).subscribe((res: any) => {
                     this.commentairePjBackendData2 = res.data;

                      console.log ('this.commentairePjBackendData2: ', this.commentairePjBackendData2);
                     
                      this.commentaireIdPj =  res.data[0].id;
                     
                      console.log ('this.commentaireIdPj: ', this.commentaireIdPj);
             })
       
      }


      
      onAnnuler() {  
          
        // this.commentaireForm.reset();

          this.commentaireForm.controls['selectedCommentairePj'].setValue("");

          this.commentaireForm.controls['selectedReponse'].setValue("");

      }

      onValider() {

        if ((this.commentaireForm.controls['selectedReponse'].value ===  null) || (this.commentaireForm.controls['selectedReponse'].value ===  '') ) {
          alert( " Réponse manquante");
          return;
        }

        this.VerifNul(this.commentaireForm.controls['selectedReponse'].value);
        this.commentaireForm.controls['selectedReponse'].setValue(this.Chaine_U);
        this.Apostrophe(this.commentaireForm.controls['selectedReponse'].value);
        this.commentaireForm.controls['selectedReponse'].setValue(this.Chaine_T);

        this.VerifNul(this.commentaireForm.controls['selectedNomReponse'].value);
        this.commentaireForm.controls['selectedNomReponse'].setValue(this.Chaine_U);
        this.Apostrophe(this.commentaireForm.controls['selectedNomReponse'].value);
        this.commentaireForm.controls['selectedNomReponse'].setValue(this.Chaine_T);
        
        this.VerifNul(this.commentaireForm.controls['selectedPrenomReponse'].value);
        this.commentaireForm.controls['selectedPrenomReponse'].setValue(this.Chaine_U);
        this.Apostrophe(this.commentaireForm.controls['selectedPrenomReponse'].value);
        this.commentaireForm.controls['selectedPrenomReponse'].setValue(this.Chaine_T);



      
        console.log ('this.commentaireForm.value: ', this.commentaireForm.value);

        console.log ('this.editCommentaireId: ', this.editCommentaireId);

        this.successmsg = "La réponse a été envoyée au destinaire concerné."

        this.service.modifCommentaire(this.commentaireForm.value, this.editCommentaireId).subscribe((res: any) => {
                      // this.onAnnuler();
        })

   
        alert ("La réponse au courrier concernant la fiche présente va être envoyée au destinataire concerné.")
   
                
        // this.message = "Bonjour,"+ "<BR><BR><BR>"
        // + "Merci, nous venons de réceptionner votre courrier concernant la fiche :"+ "<BR><BR>"+
        // this.familleEdit + "/"+this. societeEdit               
        // +"<BR><BR><BR>"
               
        // this.message2 =   "Cordialement, "+ "<BR>" +
        //                   "L’équipe Relation Partenaire" 

        //  console.log ('this.message: ', this.message +  this.message2);

        //  this.destinataire = this.emailT;

        //  console.log (' this.destinataire: ',  this.destinataire);

        //  this.service.sendMail(this.expediteur,this.destinataire,this.sujet,this.message + this.message2).subscribe((res: any) => {})

        this.service.getInformationCommentaire(this.editCommentaireId).subscribe((res: any) => {
                            
               

          this.commentaireForm.controls['selectedFamille'].setValue(res.data[0].famille);
          console.log ('res.data[0].famille: ', res.data[0].famille);

          this.commentaireForm.controls['selectedSociete'].setValue(res.data[0].societe);
          console.log ('res.data[0].societe: ', res.data[0].societe);   
          
          this.commentaireForm.controls['selectedmailIdentifiant'].setValue(res.data[0].mailIdentifiant);
          console.log ('res.data[0].mailIdentifiant: ', res.data[0].mailIdentifiant);               

          this.destinataire = res.data[0].mailIdentifiant;
        
          this.commentaireForm.controls['selectedReponse'].setValue(res.data[0].reponse);
          console.log ('res.data[0].reponse: ', res.data[0].reponse);

           
            this.sujet = "Réponse à votre courrier concernant la fiche " +  res.data[0].famille +
            "/" + res.data[0].societe;


            this.message = res.data[0].reponse + " ";

            // alert (this.sujet);

            // alert (this.destinataire);

            // alert (this.message);

            this.service.sendMail(this.expediteur,this.destinataire,this.sujet,this.message ).subscribe((res: any) => {})
    
          }) 

          
            // getRechercheNbFichesComNonTraitee


            this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
              this.rechercheBackendData2 = res.data[0].compteur;
              console.log ('res.data.compteur: ', res.data[0].compteur);


                localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  

                this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
                console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

            })

    }

    // onVisualiser() {


                
    //     //           // Route pour télécharger un fichier en fonction de l'ID


    //     // app.get('/backend/load', (req, res) => {
    //     //   const fileId = req.query.id;

    //     console.log ('onVisualiser');

    //     this.service.getInformationCommentaire2(this.identifiantId).subscribe((res: any) => {

    //       console.log ('onVisualiser2 ');

    //       this.commentaireForm.controls['selectedChoix'].setValue(res.data[0].nomPieceJointe);
    //       console.log ('res.data[0].nomPieceJointe: ', res.data[0].nomPieceJointe);
          
    //       this.identifiantChoix = res.data[0].nomPieceJointe;
          
    //       this.commentaireForm.controls['selectedFile'].setValue(res.data[0].pieceJointe);
    //       console.log ('res.data[0].pieceJointe: ', res.data[0].pieceJointe);

    //       this.identifiantFile = res.data[0].pieceJointe;

    //       this.commentaireForm.controls['selectedTypeMimePieceJointe'].setValue(res.data[0].typeMimePieceJointe);
    //       console.log ('res.data[0].typeMimePieceJointe: ', res.data[0].typeMimePieceJointe);        

    //     })
    // }  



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
  
          console.log (' this.Chaine_T: ', this.Chaine_T);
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




