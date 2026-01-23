import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFichePartenaireApiService } from './recherche-fiche-partenaire-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-recherche-fiche-partenaire',
  templateUrl: './recherche-fiche-partenaire.component.html',
  styleUrls: ['./recherche-fiche-partenaire.component.scss']
})
export class RechercheFichePartenaireComponent implements OnInit {

   
  statutBackendData: any[] =[];

   identifiantEdit:  any;
   nom: string | undefined;
   prenom : string | undefined;

  successmsg: string = "";
  errormsg: string = "";

  rechercheFichePartenaireBackendData: any[] =[];
  rechercheFichePartenaireBackendData2: any[] =[];
 
  rechercheBackendData: any[] =[];  
  rechercheBackendData2: any[] =[];

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0; 

  rechercheFichePartenaireForm = new UntypedFormGroup({    
    'familleSelect': new UntypedFormControl('', Validators.required),
    'societeSelect': new UntypedFormControl('', Validators.required),
  });  

 

  constructor(private service: RechercheFichePartenaireApiService) { }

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
                    console.log ("Recherche personnalisée des fiches 'Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche personnalisée des fiches 'Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
      })    //  getNomPrenom  
    
      this.service.remplissageHistoriquePage("Pilotage Partenaires").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage  


    this.service.getAllFamille().subscribe((res: any) => {
      this.rechercheFichePartenaireBackendData = res.data;
      // console.log ('this.rechercheFichePartenaireBackendData: ', this.rechercheFichePartenaireBackendData )
    })

    this.service.getAllSociete().subscribe((res: any) => {
      this.rechercheFichePartenaireBackendData2 = res.data;
      // console.log ('this.rechercheFichePartenaireBackendData2: ', this.rechercheFichePartenaireBackendData2 )
    })

  } // ngOnInit

  //  onAnnuler()
  //  permet de mettre à blanc les rubriques du formulaire 
  // 'Recherche personnalisée des fiches 'Partenaire'

  onAnnuler():void {
  
      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });                   
                        console.log ("Annuler Recherche personnalisée des fiches 'Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches 'Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res);                        
                        })  //remplissageHistoriquePage                
        })  // getNomPrenom  
        
        this.rechercheFichePartenaireForm.reset();   
        this.rechercheFichePartenaireForm.controls['familleSelect'].setValue("");    
        this.rechercheFichePartenaireForm.controls['societeSelect'].setValue("");   
   
  } //  onAnnuler()

  onRecherche():void {     
    
   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Affichage de la recherche personnalisée des fiches 'Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches 'Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
    })    //  getNomPrenom  
   
    let famille = this.rechercheFichePartenaireForm.controls['familleSelect'].value;
    let societe = this.rechercheFichePartenaireForm.controls['societeSelect'].value;  
   
    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;

    this.Apostrophe(societe);
    let societe_T = this.Chaine_T;         

    this.service.getRecherche(famille_T,societe_T).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);
    })

  } // onRecherche()

  onExcel():void {

   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
     })    //  getNomPrenom  


    let famille = this.rechercheFichePartenaireForm.controls['familleSelect'].value;
    let societe = this.rechercheFichePartenaireForm.controls['societeSelect'].value;  
   
    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;

    this.Apostrophe(societe);
    let societe_T = this.Chaine_T;         

    this.service.getRecherche(famille_T,societe_T).subscribe((res: any) => {
            this.rechercheBackendData = res.data;
            // console.log ('res.data: ', res.data);           

            // Création du workbook Excel

            const workbook = new Excel.Workbook();

            //  const worksheet = workbook.addWorksheet(sheetName);

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "FichierPartenaires";

            usagers.getColumn("A").width = 60;
            usagers.getColumn("B").width = 60;
            usagers.getColumn("C").width = 100;
            usagers.getColumn("D").width = 100;
            usagers.getColumn("E").width = 100;
            usagers.getColumn("F").width = 100;
            usagers.getColumn("G").width = 100;
            usagers.getColumn("H").width = 100;


            usagers.getCell('A1').value = "Nom du partenaire";
            usagers.getCell('B1').value = "Contrat de service";
            usagers.getCell('C1').value = "Présentation du partenaire";
            usagers.getCell('D1').value = "Présentation du contrat de service";
            usagers.getCell('E1').value = "Contraintes";
            usagers.getCell('F1').value = "Contacts privilégiés";
            usagers.getCell('G1').value = "Principale Action";
            usagers.getCell('H1').value = "Notification";
       
          
            usagers.getCell('A1').font = {bold:true};
            usagers.getCell('B1').font = {bold:true};
            usagers.getCell('C1').font = {bold:true};
            usagers.getCell('D1').font = {bold:true};
            usagers.getCell('E1').font = {bold:true};
            usagers.getCell('F1').font = {bold:true};
            usagers.getCell('G1').font = {bold:true};  
            usagers.getCell('H1').font = {bold:true};  


            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('G1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('H1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};

             let ligne = 2;

              // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

       
              // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
    
               this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                    //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
        
                    usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                    usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                    usagers.getCell(ligne,3).value = rechercheBackendData.presentationDuClient;
                    usagers.getCell(ligne,4).value = rechercheBackendData.interetASuivreLeClient;
                    usagers.getCell(ligne,5).value = rechercheBackendData.contraintesDuClient;
                    usagers.getCell(ligne,6).value = rechercheBackendData.contactsPrivilegies; 
                    usagers.getCell(ligne,7).value = rechercheBackendData.principaleAction;
                    usagers.getCell(ligne,8).value = rechercheBackendData.alertes; 
                     
                                    
                    usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};                    

                    ligne ++;
        
                });

                  /*Save Excel File*/

                workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                      const blob = new Blob([data], { type: EXCEL_TYPE });
                      saveAs(blob, excelFileName + EXCEL_EXTENSION);               
               });

          })
              
       }  // onExcel

  // Apostrophe      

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

  } // Apostrophe 

} // export class RechercheFichePartenaireComponent
