// import { Component, OnInit } from '@angular/core';


import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { ModificationMotPasse4ApiService } from './modification-mot-passe4-api.service';

import { Router } from '@angular/router';

import * as XLSX from 'xlsx';
// import * as fs from 'fs';

// const fs = require('fs');



@Component({
  selector: 'app-modification-mot-passe4',
  templateUrl: './modification-mot-passe4.component.html',
  styleUrls: ['./modification-mot-passe4.component.scss']
})
export class ModificationMotPasse4Component implements OnInit {

  rechercheBackendData: any[] =[]; 

  successmsg: string = "";
  errormsg: string = "";

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  
  password: string = '';
  showPassword: boolean = false;

  
  password2: string = '';
  showPassword2: boolean = false;

   nomUtilisateurBackendData: any[] =[]; 

   
  nomUtilisateur: any;
  nomUtilisateur_2: any;

  
  password3: string = '';
  showPassword3: boolean = false;

  Chaine_T: string = "";
  Chaine_T2: string = " ";
 

  modificationMotPasseForm = new UntypedFormGroup({
    'selectedAncienMotPasse': new UntypedFormControl('', Validators.required),
    'selectedNouveauMotPasse': new UntypedFormControl('', Validators.required),
    'selectedConfirmationMotPasse': new UntypedFormControl('', Validators.required),        
  }); 

  
  utilisateurForm = new UntypedFormGroup({
    'identifiant': new UntypedFormControl('', Validators.required),
    'motDePasse': new UntypedFormControl('', Validators.required),
    'nomUtilisateur': new UntypedFormControl('', Validators.required),
    'prenomUtilisateur': new UntypedFormControl('', Validators.required)     
  });

   
  I: number = 0;
  J: number = 0;
 

  constructor(private service: ModificationMotPasse4ApiService,private router:Router) { }

  ngOnInit(): void {

    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);


    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Login Modification du mot de passe: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Login Modification du mot de passe: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('remplissageJournalLog: ' , res);                        
               })  // remplissageJournalLog                
          }) //  getNomPrenom     

          this.service.remplissageHistoriquePage("Login Modification du mot de passe").subscribe
              ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
          })  // remplissageHistoriquePage  





  }

  onValider():void {

    
         this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Valider Modification du mot de passe: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Valider Modification du mot de passe: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('remplissageJournalLog: ' , res);                        
               })  // remplissageJournalLog                
          }) //  getNomPrenom     

          this.service.remplissageHistoriquePage("Valider Modification du mot de passe").subscribe
              ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
          })  // remplissageHistoriquePage  


    
      this.service.getRechercheMotDePasse(this.identifiantEdit).subscribe((res: any) => {
        this.rechercheBackendData = res.data;
        console.log ("res.data[0].motDePasse: " ,  res.data[0].motDePasse);
     
      
          let ancienMotPasse = this.modificationMotPasseForm.controls['selectedAncienMotPasse'].value;

          let nouveauMotPasse = this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value;

          let confirmationMotPasse = this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value;

          
          if ((this.modificationMotPasseForm.controls['selectedAncienMotPasse'].value ===  null) || 
              (this.modificationMotPasseForm.controls['selectedAncienMotPasse'].value ===  '') ) {
                          alert( " Ancien mot de passe manquant");
                          return;
                  }

          if ((this.modificationMotPasseForm.controls['selectedAncienMotPasse'].value.length < 12 )) {
                
                  alert( "L'ancien mot de passe doit posséder au moins 12 caractères. ");
                  return;

          }       

          

          if ((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value ===  null) || 
              (this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value ===  '') ) {

                          alert( "Nouveau mot de passe manquant");
                          return;

          }

        

          if ((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value.length < 12 )) {                
                  alert( "Le nouveau mot de passe doit posséder au moins 12 caractères. ");
                  return;
          }    

          if  (!/\d/.test((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère numérique. ");
                  return;
          }    

          if  (!/[A-Z]/.test((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins une lettre majuscule. ");
                  return;
          }  

          if  (!/[!@#$%^&*(),.?":{}|<>]/.test((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère spécial. ");
                  return;
          }  

          if ( this.modificationMotPasseForm.controls['selectedAncienMotPasse'].value ===
                this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value)            
          {                
                  alert( "Le nouveau mot de passe doit être différent de l'ancien mot de passe. ");
                  return;
          }  

          if ((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value ===  null) || 
              (this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value ===  '') ) {

                          alert( "Confirmation du mot de passe manquante");
                          return;

          }

          if ((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value.length < 12 )) {                
                  alert( "La confirmation du mot de passe doit posséder au moins 12 caractères. ");
                  return;
          }    

          
          if ((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value.length < 12 )) {                
                  alert( "Le nouveau mot de passe doit posséder au moins 12 caractères. ");
                  return;
          }    

          if  (!/\d/.test((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère numérique. ");
                  return;
          }    

          if  (!/[A-Z]/.test((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins une lettre majuscule. ");
                  return;
          }  

          if  (!/[!@#$%^&*(),.?":{}|<>]/.test((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins spécial.");
                  return;
          }  



          if (res.data[0].motDePasse === ancienMotPasse ) {

                // alert( " L'ancien mot de passe " + ancienMotPasse + "  est correct !");

                if (nouveauMotPasse === confirmationMotPasse ) {

             

                  //  this.service.modifMotDePasse(this.identifiantEdit, nouveauMotPasse).subscribe((res: any) => {  
                  //   // this.successmsg = res.message;
                     
                  //  });

                // modifMotDePasse

                    this.service.modifMotDePasse(this.modificationMotPasseForm.value, this.identifiantEdit).subscribe((res: any) => {});                         
                 
                    this.utilisateurForm.controls['identifiant'].setValue(this.identifiantEdit);

                    // alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est correct !");
                       // getNomUtilisateur

                      this.service.getNomUtilisateur(this.utilisateurForm.controls['identifiant'].value).subscribe((res: any) => {
                        this.nomUtilisateurBackendData = res.data;

                        console.log ('this.nomUtilisateurBackendData: ', this.nomUtilisateurBackendData)
                        console.log ('this.nomUtilisateurBackendData[0].nom: ', this.nomUtilisateurBackendData[0].nom)

                        this.nomUtilisateur = this.nomUtilisateurBackendData[0].nom;

                        this.Apostrophe(this.nomUtilisateur);

                        this.nomUtilisateur_2 = this.Chaine_T;                       

                        this.utilisateurForm.controls['nomUtilisateur'].setValue(this.nomUtilisateur_2);   
                        this.utilisateurForm.controls['motDePasse'].setValue("");   
                        this.utilisateurForm.controls['prenomUtilisateur'].setValue("");   


                        
                       

                        // remplissageHistorique 
                          
                        this.service.remplissageHistorique(this.utilisateurForm.value).subscribe
                              ((res: any) => {
                                    console.log ('resRemplissageHistorique: ' , res);                        
                         })  //remplissageHistorique  

                      }) // getNomUtilisateur

                    alert( " Le mot de passe en question est valide.");

                    this.onAnnuler();

                    this.router.navigate(['/menu']);


                    return;  

                }
             
                else {
                      //  this.errormsg = " Le nouveau mot de passe " + nouveauMotPasse + "  est erroné !"; 

                      //  alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est erroné !");

                       alert( " Le nouveau mot de passe est erroné !");

                       this.onAnnuler();
                       
                       return;           
                }
             

                          
                  
          }   
          else {

              // this.errormsg = " L'ancien mot de passe " + ancienMotPasse + "  est erroné !"; 

              // alert( " L'ancien mot de passe " + ancienMotPasse + "  est erroné !");

              alert( " L'ancien mot de passe est erroné !");

               this.onAnnuler();

              return;           
          }

         

      })    
    
 




  }


  onAnnuler():void {

      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Annuler Modification du mot de passe: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Annuler Modification du mot de passe: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('remplissageJournalLog: ' , res);                        
               })  // remplissageJournalLog                
          }) //  getNomPrenom     

          this.service.remplissageHistoriquePage("Annuler Modification du mot de passe").subscribe
              ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
          })  // remplissageHistoriquePage  



    
    this.modificationMotPasseForm.reset();   
    this.modificationMotPasseForm.controls['selectedAncienMotPasse'].setValue("");
    this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].setValue("");  
    this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].setValue("");    
   
  }


  onExcel():void {

          // Définir le chemin du fichier Excel

      // const filePath: string = 'C:\Mes Sites\Ref_client\Bases\Sites.xlsx';

      // const fs = require('fs');


      // console.log('onExcel');



      // // Lire le contenu du fichier Excel
      // const fileContent: Buffer = fs.readFileSync(filePath);

      // // Convertir le contenu du fichier Excel en tableau de données
      // const workbook: XLSX.WorkBook = XLSX.read(fileContent, { type: 'buffer' });
      // const sheetName: string = workbook.SheetNames[0];
      // const worksheet: XLSX.WorkSheet = workbook.Sheets[sheetName];
      // const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      // // Afficher les données importées
      // console.log(jsonData);


        }  


        
    togglePassword(): void {
          this.showPassword = !this.showPassword;
        }

    clearPassword(): void {
            this.password = '';
          }


          
    togglePassword2(): void {
          this.showPassword2 = !this.showPassword2;
        }

    clearPassword2(): void {
            this.password2 = '';
          }

          
    togglePassword3(): void {
          this.showPassword3 = !this.showPassword3;
        }

    clearPassword3(): void {
            this.password3 = '';
          }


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



}
































// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-modification-mot-passe4',
//   templateUrl: './modification-mot-passe4.component.html',
//   styleUrls: ['./modification-mot-passe4.component.scss']
// })
// export class ModificationMotPasse4Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
