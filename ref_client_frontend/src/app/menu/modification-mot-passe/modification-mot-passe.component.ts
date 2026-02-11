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

 

  modificationMotPasseForm = new UntypedFormGroup({
    'selectedAncienMotPasse': new UntypedFormControl('', Validators.required),
    'selectedNouveauMotPasse': new UntypedFormControl('', Validators.required),
    'selectedConfirmationMotPasse': new UntypedFormControl('', Validators.required),        
  }); 
 

  constructor(private service: ModificationMotPasseApiService) { }

  ngOnInit(): void {

    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);

  }

  onValider():void {

    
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

           if ((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value ===  null) || 
              (this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value ===  '') ) {

                          alert( "Confirmation du mot de passe manquante");
                          return;

          }

          if ((this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value.length < 12 )) {
                
                  alert( "La confirmation du mot de passe doit posséder au moins 12 caractères. ");
                  return;

          }    




          if (res.data[0].motDePasse === ancienMotPasse ) {

                // alert( " L'ancien mot de passe " + ancienMotPasse + "  est correct !");

                if (nouveauMotPasse === confirmationMotPasse ) {

             

                  //  this.service.modifMotDePasse(this.identifiantEdit, nouveauMotPasse).subscribe((res: any) => {  
                  //   // this.successmsg = res.message;
                     
                  //  });

                // modifMotDePasse

                   this.service.modifMotDePasse(this.modificationMotPasseForm.value, this.identifiantEdit).subscribe((res: any) => {  
                              
                   });

                   alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est correct !");

                    this.onAnnuler();

                    return;  

                }
             
                else {
                      //  this.errormsg = " Le nouveau mot de passe " + nouveauMotPasse + "  est erroné !"; 

                       alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est erroné !");

                       this.onAnnuler();
                       
                       return;           
                }
             

                          
                  
          }   
          else {

              // this.errormsg = " L'ancien mot de passe " + ancienMotPasse + "  est erroné !"; 

              alert( " L'ancien mot de passe " + ancienMotPasse + "  est erroné !");

               this.onAnnuler();

              return;           
          }

         

      })    
    
 




  }


  onAnnuler():void {
    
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

}
