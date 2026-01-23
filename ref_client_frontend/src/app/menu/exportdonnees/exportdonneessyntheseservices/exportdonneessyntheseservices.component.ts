
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ExportdonneessyntheseservicesApiService } from './exportdonneessyntheseservices-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'



@Component({
  selector: 'app-exportdonneessyntheseservices',
  templateUrl: './exportdonneessyntheseservices.component.html',
  styleUrls: ['./exportdonneessyntheseservices.component.scss']
})



// export class ExportdonneessyntheseservicesComponent implements OnInit {

  export class ExportdonneessyntheseservicesComponent implements OnInit {

  statutBackendData: any[] =[];
    
  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  rechercheBackendData: any[] =[];   

  constructor(private service: ExportdonneessyntheseservicesApiService) { }

// ngOnInit
// permet d'initialiser le programme

  ngOnInit(): void {                

       this.identifiantEdit = localStorage.getItem('identifiantEdit');

       this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
            this.statutBackendData = res.data;
       })


       this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Exportation des données de la Table syntheseServices en fichier Excel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Exportation des données de la Table syntheseServices en fichier Excel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })    //  getNomPrenom  

      // remplissageHistoriquePage 
      
      this.service.remplissageHistoriquePage("Exportation des données de la Table syntheseServices en fichier Excel").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage  

   } // ngOnInit


// onExcel()
// permet de créer un fichier 'Excel' contenant les données de la Table syntheseServices'

  onExcel():void {
        this.service.getRecherche().subscribe((res: any) => {

            this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Table syntheseServices: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Table syntheseServices: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
            })    //  getNomPrenom  

            this.rechercheBackendData = res.data;
            
            // console.log ('this.rechercheBackendDataEXCEL: ', this.rechercheBackendData);
            // console.log ('res.data: ', res.data);    
            
            // Création du workbook Excel

            const workbook = new Excel.Workbook();

            //  const worksheet = workbook.addWorksheet(sheetName);

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "fichierSyntheseServices";

            usagers.getColumn("A").width = 30;
            usagers.getColumn("B").width = 30;
            usagers.getColumn("C").width = 100;
            usagers.getColumn("D").width = 100;
            usagers.getColumn("E").width = 30;
            usagers.getColumn("F").width = 100;
            usagers.getColumn("G").width = 30;
            usagers.getColumn("H").width = 30; 
            usagers.getColumn("I").width = 30;
            usagers.getColumn("J").width = 30;
            usagers.getColumn("K").width = 30;
            usagers.getColumn("L").width = 30;
            usagers.getColumn("M").width = 30;        

            usagers.getCell('A1').value = "id";
            usagers.getCell('B1').value = "indicateurId";
            usagers.getCell('C1').value = "flux";
            usagers.getCell('D1').value = "descriptionFlux";
            usagers.getCell('E1').value = "typeEchange";
            usagers.getCell('F1').value = "frequenceEchange";
            usagers.getCell('G1').value = "aPreciser";           
            usagers.getCell('H1').value = "sensEchange";
            usagers.getCell('I1').value = "communicationDISI";
            usagers.getCell('J1').value = "nColibri";
            usagers.getCell('K1').value = "aPreciser2";
            usagers.getCell('L1').value = "circuitIncident";
            usagers.getCell('M1').value = "aPreciser3";     

            usagers.getCell('A1').font = {bold:true};
            usagers.getCell('B1').font = {bold:true};
            usagers.getCell('C1').font = {bold:true};
            usagers.getCell('D1').font = {bold:true};
            usagers.getCell('E1').font = {bold:true};
            usagers.getCell('F1').font = {bold:true};
            usagers.getCell('G1').font = {bold:true};
            usagers.getCell('H1').font = {bold:true};
            usagers.getCell('I1').font = {bold:true};
            usagers.getCell('J1').font = {bold:true};
            usagers.getCell('L1').font = {bold:true};
            usagers.getCell('M1').font = {bold:true};
          
                    

            let ligne = 2;

            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

        
            this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                  // console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData.id;
                  usagers.getCell(ligne,2).value = rechercheBackendData.indicateurId;
                  usagers.getCell(ligne,3).value = rechercheBackendData.flux;
                  usagers.getCell(ligne,4).value = rechercheBackendData.descriptionFlux;
                  usagers.getCell(ligne,5).value = rechercheBackendData.typeEchange;
                  usagers.getCell(ligne,6).value = rechercheBackendData.frequenceEchange;                  
                  usagers.getCell(ligne,7).value = rechercheBackendData.aPreciser;
                  usagers.getCell(ligne,8).value = rechercheBackendData.sensEchange;
                  usagers.getCell(ligne,9).value = rechercheBackendData.communicationDISI;
                  usagers.getCell(ligne,10).value = rechercheBackendData.nColibri;
                  usagers.getCell(ligne,11).value = rechercheBackendData.aPreciser2;                  
                  usagers.getCell(ligne,12).value = rechercheBackendData.circuitIncident;
                  usagers.getCell(ligne,13).value = rechercheBackendData.aPreciser3;   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};   
                  usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,13).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                            
                  ligne ++;                 
 
            });
            
                       /*Save Excel File*/
                      workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                        const blob = new Blob([data], { type: EXCEL_TYPE });
                        saveAs(blob, excelFileName + EXCEL_EXTENSION);
                     });    

        })
   } // onExcel()

} // export class ExportdonneessyntheseservicesComponent