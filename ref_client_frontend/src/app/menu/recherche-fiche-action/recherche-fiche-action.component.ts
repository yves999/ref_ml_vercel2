
import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFicheSuiviApiService } from './recherche-fiche-action-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

import * as fs from 'fs';

import * as XLSX from 'xlsx';



// import { Component, OnInit } from '@angular/core';
// import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { RechercheFicheSuiviApiService } from './recherche-fiche-action-api.service';

@Component({
  selector: 'app-recherche-fiche-action',
  templateUrl: './recherche-fiche-action.component.html',
  styleUrls: ['./recherche-fiche-action.component.scss']
})

export class RechercheFicheActionComponent implements OnInit {

  statutBackendData: any[] =[];

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  successmsg: string = "";
  errormsg: string = "";

  rechercheFicheSuiviBackendData: any[] =[];
  rechercheFicheSuiviBackendData2: any[] =[];
  rechercheFicheSuiviBackendData3: any[] =[];
  rechercheFicheSuiviBackendData4: any[] =[];
  rechercheFicheSuiviBackendData5: any[] =[];
 
  rechercheBackendData: any[] =[];  
  rechercheBackendData2: any[] =[];

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0; 


  rechercheFicheActionForm = new UntypedFormGroup({    
    'familleSelect': new UntypedFormControl('', Validators.required),
    'origineSelect': new UntypedFormControl('', Validators.required),
    'responsableSelect': new UntypedFormControl('', Validators.required),
    'etatSelect': new UntypedFormControl('', Validators.required),
  })

  constructor(private service: RechercheFicheSuiviApiService) { }

  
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
                    console.log ("Recherche personnalisée des fiches 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche personnalisée des fiches 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })    //  getNomPrenom  

      // remplissageHistoriquePage 
  
           this.service.remplissageHistoriquePage("Pilotage Suivi des actions").subscribe
           ((res: any) => {
              //  console.log ('resRemplissageHistoriquePage: ' , res);                        
           })  //remplissageHistoriquePage  

      // getAllFamille

      this.service.getAllFamille().subscribe((res: any) => {
        this.rechercheFicheSuiviBackendData = res.data;
        // console.log ('this.rechercheFicheSuiviBackendData: ', this.rechercheFicheSuiviBackendData )
      })
      
      // getAllOrigine
        
      this.service.getAllOrigine().subscribe((res: any) => {
        this.rechercheFicheSuiviBackendData2 = res.data;
        // console.log ('this.rechercheFicheSuiviBackendData2: ', this.rechercheFicheSuiviBackendData2 )
      })

       // getAllResponsable
        
       this.service.getAllResponsable().subscribe((res: any) => {
        this.rechercheFicheSuiviBackendData3 = res.data;
        // console.log ('this.rechercheFicheSuiviBackendData3: ', this.rechercheFicheSuiviBackendData3 )
      })

       // getAllEtat
        
       this.service.getAllEtat().subscribe((res: any) => {
        this.rechercheFicheSuiviBackendData4 = res.data;
        // console.log ('this.rechercheFicheSuiviBackendData4: ', this.rechercheFicheSuiviBackendData4 )
      })

  } // ngOnInit()
  
  //  onAnnuler()
  //  permet de mettre à blanc les rubriques du formulaire 
  // 'Recherche personnalisée des fiches 'Suivi des actions'
  
  onAnnuler():void {

      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                          this.nom = (res.data[0].nom);          
                          this.prenom = (res.data[0].prenom);                                    
                          const now = new Date();
                          const dateFr = now.toLocaleString('fr-FR', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          });                   
                          console.log ("Annuler Recherche personnalisée des fiches 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                          this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                              ((res: any) => {
                              // console.log ('resRemplissageHistoriquePage: ' , res);                        
                          })  //remplissageHistoriquePage                
          })    //  getNomPrenom      

        this.rechercheFicheActionForm.reset();
        this.rechercheFicheActionForm.controls['familleSelect'].setValue("");
        this.rechercheFicheActionForm.controls['origineSelect'].setValue("");
        this.rechercheFicheActionForm.controls['responsableSelect'].setValue("");
        this.rechercheFicheActionForm.controls['etatSelect'].setValue("");
    
  } //  onAnnuler()

  // onRecherche()
  // Affichage de la recherche personnalisée des fiches 'Suivi des actions'

 onRecherche():void {     
  
   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Affichage de la recherche personnalisée des fiches 'Suivi des actions' : ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches 'Suivi des actions' : " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
    })    //  getNomPrenom  

  let famille = this.rechercheFicheActionForm.controls['familleSelect'].value;

  let origine = this.rechercheFicheActionForm.controls['origineSelect'].value;

  let responsable = this.rechercheFicheActionForm.controls['responsableSelect'].value;

  let etat = this.rechercheFicheActionForm.controls['etatSelect'].value;

  this.Apostrophe(famille);
  let famille_T = this.Chaine_T;

  this.Apostrophe(origine);
  let origine_T = this.Chaine_T;

  this.Apostrophe(responsable);
  let responsable_T = this.Chaine_T;

  this.Apostrophe(etat);
  let etat_T = this.Chaine_T;
  
  // console.log(" famille: " + famille_T); 
  // console.log(" origine: " + origine_T);
  // console.log(" responsable: " + responsable_T);  
  // console.log(" etat: " + etat_T);     

  this.service.getRecherche(famille_T,origine_T,responsable_T,etat_T).subscribe((res: any) => {
    this.rechercheBackendData = res.data;
    // console.log ('res.data: ', res.data);
  })

} // onRecherche()

// onExcel()
// permet de créer un fichier 'Excel' contenant les données des fiches 'Suivi des actions'

    onExcel():void {

       this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  
         
          let famille = this.rechercheFicheActionForm.controls['familleSelect'].value;
    
          let origine = this.rechercheFicheActionForm.controls['origineSelect'].value;
    
          let responsable = this.rechercheFicheActionForm.controls['responsableSelect'].value;
    
          let etat = this.rechercheFicheActionForm.controls['etatSelect'].value;
    
          this.Apostrophe(famille);
          let famille_T = this.Chaine_T;
    
          this.Apostrophe(origine);
          let origine_T = this.Chaine_T;
    
          this.Apostrophe(responsable);
          let responsable_T = this.Chaine_T;
    
          this.Apostrophe(etat);
          let etat_T = this.Chaine_T;
      
          // console.log(" famille: " + famille_T); 
          // console.log(" origine: " + origine_T);
          // console.log(" responsable: " + responsable_T);  
          // console.log(" etat: " + etat_T); 
        
        this.service.getRecherche(famille_T,origine_T,responsable_T,etat_T).subscribe((res: any) => {
            this.rechercheBackendData = res.data;
            //  console.log ('res.data: ', res.data);

                    // Création du workbook Excel
        
                    const workbook = new Excel.Workbook();
        
                    //  const worksheet = workbook.addWorksheet(sheetName);
        
                        const usagers  = workbook.addWorksheet('Usagers');
                        const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                        const EXCEL_EXTENSION = '.xlsx';
        
                    let excelFileName: string = "FichierSuiviActions";
        
                    usagers.getColumn("A").width = 60;
                    usagers.getColumn("B").width = 60;
                    usagers.getColumn("C").width = 30;
                    usagers.getColumn("D").width = 100;
                    usagers.getColumn("E").width = 100;
                    usagers.getColumn("F").width = 30;
                    usagers.getColumn("G").width = 30;
                    usagers.getColumn("H").width = 30;
                    usagers.getColumn("I").width = 30;
                    usagers.getColumn("J").width = 30;
                    usagers.getColumn("K").width = 30;
                    usagers.getColumn("L").width = 30;
    
        
                    usagers.getCell('A1').value = "Nom du partenaire";
                    usagers.getCell('B1').value = "Contrat de service";
                    usagers.getCell('C1').value = "Origine";
                    usagers.getCell('D1').value = "Description du phénomème";
                    usagers.getCell('E1').value = "Action proposée";
                    usagers.getCell('F1').value = "Responsable";
                    usagers.getCell('G1').value = "Etat";
                    usagers.getCell('H1').value = "Avancement";
                    usagers.getCell('I1').value = "Clos le";
                    usagers.getCell('J1').value = "Date de prise d'action";
                    usagers.getCell('K1').value = "Echéance initiale";
                    usagers.getCell('L1').value = "Echéance actualisée";
                
                  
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
        
        
                    usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('G1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('H1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('I1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('J1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('K1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell('L1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  
        
                    let ligne = 2;
        
                      // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);
        
              
                      // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
            
                      this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                                      
                            //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
                
                            usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                            usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                            usagers.getCell(ligne,3).value = rechercheBackendData.origine;
                            usagers.getCell(ligne,4).value = rechercheBackendData.descriptionPhenomene;
                            usagers.getCell(ligne,5).value = rechercheBackendData.actionProposee;
                            usagers.getCell(ligne,6).value = rechercheBackendData.responsable;  
                            usagers.getCell(ligne,7).value = rechercheBackendData.etat;
                            usagers.getCell(ligne,8).value = rechercheBackendData.avancement; 
                            usagers.getCell(ligne,9).value = rechercheBackendData.closLe;
                            usagers.getCell(ligne,10).value = rechercheBackendData.datePriseAction;  
                            usagers.getCell(ligne,11).value = rechercheBackendData.echeanceInitiale;
                            usagers.getCell(ligne,12).value = rechercheBackendData.echeanceActualisee; 
                            
                                            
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
                
                        });
        
                        /*Save Excel File*/
                    workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                      const blob = new Blob([data], { type: EXCEL_TYPE });
                      saveAs(blob, excelFileName + EXCEL_EXTENSION);
                    });

                  }) 
    
        } // onExcel()
                   
        //  Apostrophe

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
          
            }  //  Apostrophe
                  
   } // export class RechercheFicheActionComponent 


  