


import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ExportdonneesindicateurApiService } from './exportdonneesindicateur-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


@Component({
  selector: 'app-exportdonneesindicateur',
  templateUrl: './exportdonneesindicateur.component.html',
  styleUrls: ['./exportdonneesindicateur.component.scss']
})


export class ExportdonneesindicateurComponent implements OnInit {

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  statutBackendData: any[] =[];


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

  constructor(private service: ExportdonneesindicateurApiService) { }

  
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
                    console.log ("Exportation des données de la Table Partenaires en fichier Excel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Exportation des données de la Table Partenaires en fichier Excel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })    //  getNomPrenom  

      
           // remplissageHistoriquePage 
  
           this.service.remplissageHistoriquePage("Exportation des données de la Table Partenaires en fichier Excel").subscribe
           ((res: any) => {
              //  console.log ('resRemplissageHistoriquePage: ' , res);                        
           })  //remplissageHistoriquePage  

    } // ngOnInit

// onExcel()
// permet de créer un fichier 'Excel' contenant les données de la Table Partenaires'

  onExcel():void {

        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Table Partenaires: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Table Partenaires: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  

        // console.log ('onExcel_Partenaires');              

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

            // let excelFileName: string = "fichierIndicateur";

            let excelFileName: string = "fichierPartenaires";

            usagers.getColumn("A").width = 30;
            usagers.getColumn("B").width = 60;
            usagers.getColumn("C").width = 60;
            usagers.getColumn("D").width = 60;
            usagers.getColumn("E").width = 100;
            usagers.getColumn("F").width = 100;
            usagers.getColumn("G").width = 100;
            usagers.getColumn("H").width = 100;
            usagers.getColumn("I").width = 100;
            usagers.getColumn("J").width = 100;
            usagers.getColumn("K").width = 60;
            usagers.getColumn("L").width = 60;


            usagers.getCell('A1').value = "id";
            usagers.getCell('B1').value = "famille ";
            usagers.getCell('C1').value = "familleArchive";
            usagers.getCell('D1').value = "societe";
            usagers.getCell('E1').value = "presentationDuClient";
            usagers.getCell('F1').value = "principaleAction";
            usagers.getCell('G1').value = "principaleAction";
            usagers.getCell('H1').value = "famille ";
            usagers.getCell('I1').value = "familleArchive";
            usagers.getCell('J1').value = "alertes";
            usagers.getCell('K1').value = "nomPieceJointe";
            usagers.getCell('L1').value = "typeMimePieceJointe";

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
            usagers.getCell('K1').font = {bold:true};
            usagers.getCell('L1').font = {bold:true};

            let ligne = 2;

            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

        
            this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                  // console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData.id;
                  usagers.getCell(ligne,2).value = rechercheBackendData.famille;
                  usagers.getCell(ligne,3).value = rechercheBackendData.familleArchive;
                  usagers.getCell(ligne,4).value = rechercheBackendData.societe;
                  usagers.getCell(ligne,5).value = rechercheBackendData.presentationDuClient ;
                  usagers.getCell(ligne,6).value = rechercheBackendData.interetASuivreLeClient;                  
                  usagers.getCell(ligne,7).value = rechercheBackendData.contraintesDuClient;
                  usagers.getCell(ligne,8).value = rechercheBackendData.contactsPrivilegies;
                  usagers.getCell(ligne,9).value = rechercheBackendData.principaleAction;
                  usagers.getCell(ligne,10).value = rechercheBackendData.alertes;
                  usagers.getCell(ligne,11).value = rechercheBackendData.nomPieceJointe;
                  usagers.getCell(ligne,12).value = rechercheBackendData.typeMimePieceJointe;                 
   
                                  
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

                  ligne ++;                  
 
            });  // rechercheBackendData
            
             /*Save Excel File*/

             workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                        const blob = new Blob([data], { type: EXCEL_TYPE });
                        saveAs(blob, excelFileName + EXCEL_EXTENSION);
             });    

        })

   } // onExcel()

} // export class ExportdonneesindicateurComponent





















