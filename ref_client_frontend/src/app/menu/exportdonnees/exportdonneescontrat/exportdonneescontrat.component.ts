

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ExportdonneescontratApiService } from './exportdonneescontrat-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'




@Component({
  selector: 'app-exportdonneescontrat',
  templateUrl: './exportdonneescontrat.component.html',
  styleUrls: ['./exportdonneescontrat.component.scss']
})


export class ExportdonneescontratComponent implements OnInit {

  statutBackendData: any[] =[];

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  rechercheFicheContratsSignesBackendData: any[] =[];
  rechercheFicheContratsSignesBackendData2: any[] =[];
  rechercheFicheContratsSignesBackendData3: any[] =[];
  rechercheFicheContratsSignesBackendData4: any[] =[];
  rechercheFicheContratsSignesBackendData5: any[] =[];

  rechercheBackendData: any[] =[];  
  rechercheBackendData2: any[] =[];

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0; 

  constructor(private service: ExportdonneescontratApiService) { }

  // ngOnInit
  // permet d'initialiser le programme

  ngOnInit(): void { 

          this.identifiantEdit = localStorage.getItem('identifiantEdit');

          this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
            this.statutBackendData = res.data;

            // console.log ('res.data[0].statut: ', (res.data[0].statut));      

            // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
                    
            // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

           })


          this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Exportation des données de la Table contratSigneClient en fichier Excel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Exportation des données de la Table contratSigneClient en fichier Excel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })    //  getNomPrenom 
              
          // remplissageHistoriquePage 
          
          this.service.remplissageHistoriquePage("Exportation des données de la Table contratSigneClient en fichier Excel").subscribe
          ((res: any) => {
              // console.log ('resRemplissageHistoriquePage: ' , res);                        
          })  //remplissageHistoriquePage  

   } // ngOnInit

   
// onExcel()
// permet de créer un fichier 'Excel' contenant les données de la Table contratSigneClient'

 onExcel():void {

        
       this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Table contratSigneClient: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Table contratSigneClient: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  




        this.service.getRecherche().subscribe((res: any) => {

            this.rechercheBackendData = res.data;
            // console.log ('this.rechercheBackendDataEXCEL: ', this.rechercheBackendData);
            // console.log ('res.data: ', res.data);        
            
            
            // Création du workbook Excel

            const workbook = new Excel.Workbook();

            //  const worksheet = workbook.addWorksheet(sheetName);

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "fichierContratSigne";

            usagers.getColumn("A").width = 30;
            usagers.getColumn("B").width = 30;
            usagers.getColumn("C").width = 100;
            usagers.getColumn("D").width = 30;
            usagers.getColumn("E").width = 30;
            usagers.getColumn("F").width = 30;

            usagers.getCell('A1').value = "id";
            usagers.getCell('B1').value = "indicateurId";
            usagers.getCell('C1').value = "Contrat/Convention";
            usagers.getCell('D1').value = "Conclu le";
            usagers.getCell('E1').value = "Echéance";
            usagers.getCell('F1').value = "N° Colibri";

            usagers.getCell('A1').font = {bold:true};
            usagers.getCell('B1').font = {bold:true};
            usagers.getCell('C1').font = {bold:true};
            usagers.getCell('D1').font = {bold:true};
            usagers.getCell('E1').font = {bold:true};
            usagers.getCell('F1').font = {bold:true};

            let ligne = 2;

            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);


            this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                    // console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData.id;
                  usagers.getCell(ligne,2).value = rechercheBackendData.indicateurId;
                  usagers.getCell(ligne,3).value = rechercheBackendData.typeEngagement;
                  usagers.getCell(ligne,4).value = rechercheBackendData.conclu;
                  usagers.getCell(ligne,5).value = rechercheBackendData.echeance;
                  usagers.getCell(ligne,6).value = rechercheBackendData.documentContractuel;                      
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  
                  ligne ++;
                  
 
            });
            
                       /*Save Excel File*/
                      workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                        const blob = new Blob([data], { type: EXCEL_TYPE });
                        saveAs(blob, excelFileName + EXCEL_EXTENSION);
                      });    

        })
   }

 


}



// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-exportdonneescontrat',
//   templateUrl: './exportdonneescontrat.component.html',
//   styleUrls: ['./exportdonneescontrat.component.scss']
// })


// export class ExportdonneescontratComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
