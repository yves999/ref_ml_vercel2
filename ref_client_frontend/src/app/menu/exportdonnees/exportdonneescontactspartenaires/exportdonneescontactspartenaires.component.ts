
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ExportdonneescontactspartenairesApiService } from './exportdonneescontactspartenaires-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


@Component({
  selector: 'app-exportdonneescontactspartenaires',
  templateUrl: './exportdonneescontactspartenaires.component.html',
  styleUrls: ['./exportdonneescontactspartenaires.component.scss']
})


export class ExportdonneescontactspartenairesComponent implements OnInit {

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

  constructor(private service: ExportdonneescontactspartenairesApiService) { }
    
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
                    console.log ("Exportation des données de la Table contactsPartenaires en fichier Excel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Exportation des données de la Table contactsPartenaires en fichier Excel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })    //  getNomPrenom  

        // remplissageHistoriquePage 
  
        this.service.remplissageHistoriquePage("Exportation des données de la Table contactsPartenaires en fichier Excel").subscribe
        ((res: any) => {
            // console.log ('resRemplissageHistoriquePage: ' , res);                        
        })  //remplissageHistoriquePage  

   } // ngOnInit
 
  // onExcel()
  // permet de créer un fichier 'Excel' contenant les données de la Table contactsPartenaires'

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
               console.log ("Création d'un fichier 'Excel' contenant les données de la Table contactsPartenaires: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Table contactsPartenaires: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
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

            let excelFileName: string = "fichierContactsPartenaires";

            usagers.getColumn("A").width = 30;
            usagers.getColumn("B").width = 30;
            usagers.getColumn("C").width = 60;
            usagers.getColumn("D").width = 60;
            usagers.getColumn("E").width = 100;
            usagers.getColumn("F").width = 100;
            usagers.getColumn("G").width = 100;
            usagers.getColumn("H").width = 100;
            usagers.getColumn("I").width = 100;
            usagers.getColumn("J").width = 100;
            usagers.getColumn("K").width = 100;
           
            usagers.getCell('A1').value = "id";
            usagers.getCell('B1').value = "indicateurId";
            usagers.getCell('C1').value = "nom";
            usagers.getCell('D1').value = "prenom";
            usagers.getCell('E1').value = "fonction";
            usagers.getCell('F1').value = "direction";
            usagers.getCell('G1').value = "email";
            usagers.getCell('H1').value = "telephoneMobile";
            usagers.getCell('I1').value = "telephoneFixe";
            usagers.getCell('J1').value = "probleme";
            usagers.getCell('K1').value = "envoiCommunication";    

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
          
            let ligne = 2;

            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);
        
            this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                  // console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData.id;
                  usagers.getCell(ligne,2).value = rechercheBackendData.indicateurId;
                  usagers.getCell(ligne,3).value = rechercheBackendData.nom;
                  usagers.getCell(ligne,4).value = rechercheBackendData.prenom;
                  usagers.getCell(ligne,5).value = rechercheBackendData.fonction;
                  usagers.getCell(ligne,6).value = rechercheBackendData.direction;                  
                  usagers.getCell(ligne,7).value = rechercheBackendData.email;
                  usagers.getCell(ligne,8).value = rechercheBackendData.telephoneMobile;
                  usagers.getCell(ligne,9).value = rechercheBackendData.telephoneFixe;
                  usagers.getCell(ligne,10).value = rechercheBackendData.probleme;
                  usagers.getCell(ligne,11).value = rechercheBackendData.envoiCommunication;  
                                  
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
                  
                  ligne ++;                 
 
            });
            
                       /*Save Excel File*/
                      workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                        const blob = new Blob([data], { type: EXCEL_TYPE });
                        saveAs(blob, excelFileName + EXCEL_EXTENSION);
                     });    

        })
        
   } // onExcel()

} // export class ExportdonneescontactspartenairesComponent






















