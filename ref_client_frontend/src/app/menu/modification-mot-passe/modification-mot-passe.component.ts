// import { Component, OnInit } from '@angular/core';


import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { ModificationMotPasseApiService } from './modification-mot-passe-api.service';

import * as XLSX from 'xlsx';
// import * as fs from 'fs';

// const fs = require('fs');



@Component({
  selector: 'app-modification-mot-passe',
  templateUrl: './modification-mot-passe.component.html',
  styleUrls: ['./modification-mot-passe.component.scss']
})
export class ModificationMotPasseComponent implements OnInit {

  rechercheBackendData: any[] =[]; 

  successmsg: string = "";
  errormsg: string = "";

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;
 
  

  // password: string = '';
  // showPassword: boolean = false;

  password: string = '';
  showPassword: boolean = false;

  
  password2: string = '';
  showPassword2: boolean = false;

  
  password3: string = '';
  showPassword3: boolean = false;

  modificationMotPasseForm = new UntypedFormGroup({
    'selectedAncienMotPasse': new UntypedFormControl('', Validators.required),
    'selectedNouveauMotPasse': new UntypedFormControl('', Validators.required),
    'selectedConfirmationMotPasse': new UntypedFormControl('', Validators.required),        
  }); 
  
 

  constructor(private service: ModificationMotPasseApiService) { }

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
               console.log ("Modification du mot de passe: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Modification du mot de passe: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('remplissageJournalLog: ' , res);                        
               })  // remplissageJournalLog                
          }) //  getNomPrenom     

          this.service.remplissageHistoriquePage("Modification du mot de passe").subscribe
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

        
                  //  const value = control.value || '';

                // if (value.length < 12) return { minLength: true };
                //   if (!/[A-Z]/.test(value)) return { uppercase: true };
                //   if (!/\d/.test(value)) return { number: true };
                //   if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) return { special: true };

          if ((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value ===  null) || 
              (this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value ===  '') ) {

                          alert( "Nouveau mot de passe manquant");
                          return;

          }

        
           //   if (!/[A-Z]/.test((this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value)) return { uppercase: true };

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

          if  (!/\d/.test((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère numérique. ");
                  return;
          }    

          if  (!/[A-Z]/.test((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins une lettre majuscule. ");
                  return;
          }  

          if  (!/[!@#$%^&*(),.?":{}|<>]/.test((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins spécial. ");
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
                 

                    // alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est correct !");

                    alert( " Le mot de passe en question est valide.");

                    this.onAnnuler();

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


}



