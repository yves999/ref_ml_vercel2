import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFicheSyntheseServicesApiService } from './recherche-fiche-synthese-services-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'                                   


@Component({
  selector: 'app-recherche-fiche-synthese-services',
  templateUrl: './recherche-fiche-synthese-services.component.html',
  styleUrls: ['./recherche-fiche-synthese-services.component.scss']
})

export class RechercheFicheSyntheseServicesComponent implements OnInit {

    statutBackendData: any[] =[];

    identifiantEdit:  any;
    nom: string | undefined;
    prenom : string | undefined;

   rechercheFicheSyntheseServicesBackendData: any[] =[];
   rechercheFicheSyntheseServicesBackendData2: any[] =[];
   rechercheFicheSyntheseServicesBackendData3: any[] =[];
   rechercheFicheSyntheseServicesBackendData4: any[] =[];

   rechercheBackendData: any[] =[];

   rechercheBackendData2: any[] =[];

  // activitiesBackendData: ActivityBackendData[] =[];

  successmsg: string = "";
  errormsg: string = "";

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0;  

  rechercheFicheSyntheseServicesForm = new UntypedFormGroup({    
    'frequenceSelect': new UntypedFormControl('', Validators.required),
    'typeSelect': new UntypedFormControl('', Validators.required),
    'familleSelect': new UntypedFormControl('', Validators.required),
    'sensSelect': new UntypedFormControl('', Validators.required),
   
  });

  constructor(private service: RechercheFicheSyntheseServicesApiService) { }
  
// ngOnInit()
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
                    console.log ("Recherche personnalisée des fiches 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche personnalisée des fiches 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
            })    //  getNomPrenom            

        // remplissageHistoriquePage 

          this.service.remplissageHistoriquePage("Pilotage Synthèse des services").subscribe
          ((res: any) => {
              // console.log ('resRemplissageHistoriquePage: ' + res);                        
          })  //remplissageHistoriquePage  


        this.service.getAllFrequence().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData = res.data;
          // console.log ('this.rechercheFicheSyntheseServicesBackendData: ', this.rechercheFicheSyntheseServicesBackendData )
        })

        this.service.getAllType().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData2 = res.data;
          // console.log ('this.rechercheFicheSyntheseServicesBackendData2: ', this.rechercheFicheSyntheseServicesBackendData2 )
        })

        this.service.getAllFamille().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData3 = res.data;
          // console.log ('this.rechercheFicheSyntheseServicesBackendData3: ', this.rechercheFicheSyntheseServicesBackendData3 )
        })

        this.service.getAllSens().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData4 = res.data;
          // console.log ('this.rechercheFicheSyntheseServicesBackendData4: ', this.rechercheFicheSyntheseServicesBackendData4 )
        })

  } // ngOnInit()  
   
  //  onAnnuler()
  //  permet de mettre à blanc les rubriques du formulaire 
  // 'Recherche personnalisée des fiches 'Synthèse des services'   

  onAnnuler():void {    

      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                          this.nom = (res.data[0].nom);          
                          this.prenom = (res.data[0].prenom);                                    
                          const now = new Date();
                          const dateFr = now.toLocaleString('fr-FR', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          });                   
                          console.log ("Annuler Recherche personnalisée des fiches 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                          this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                              ((res: any) => {
                              // console.log ('resRemplissageHistoriquePage: ' , res);                        
                          })  //remplissageHistoriquePage                
      })    //  getNomPrenom      

    this.rechercheFicheSyntheseServicesForm.reset();
    this.rechercheFicheSyntheseServicesForm.controls['frequenceSelect'].setValue("");
    this.rechercheFicheSyntheseServicesForm.controls['typeSelect'].setValue("");
    this.rechercheFicheSyntheseServicesForm.controls['familleSelect'].setValue("");
    this.rechercheFicheSyntheseServicesForm.controls['sensSelect'].setValue("");

  } //  onAnnuler()

  
  // onRecherche()
  // Affichage de la recherche personnalisée des fiches 'Synthèse des services'

  onRecherche():void {     
        
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                            this.nom = (res.data[0].nom);          
                            this.prenom = (res.data[0].prenom);                                    
                            const now = new Date();
                            const dateFr = now.toLocaleString('fr-FR', {
                              dateStyle: 'short',
                              timeStyle: 'short'
                            });                   
                            console.log ("Affichage de la recherche personnalisée des fiches 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                            this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                ((res: any) => {
                                // console.log ('resRemplissageHistoriquePage: ' , res);                        
                            })  //remplissageHistoriquePage                
         })    //  getNomPrenom  

        let frequence = this.rechercheFicheSyntheseServicesForm.controls['frequenceSelect'].value;

        let type = this.rechercheFicheSyntheseServicesForm.controls['typeSelect'].value;
      
        let famille = this.rechercheFicheSyntheseServicesForm.controls['familleSelect'].value;
      
        let sens = this.rechercheFicheSyntheseServicesForm.controls['sensSelect'].value;

        this.Apostrophe(famille);
        let famille_T = this.Chaine_T;

        // console.log(" frequence: " + frequence); 
        // console.log(" type: " + type); 
        // console.log(" famille_T: " + famille_T); 
        // console.log(" sens: " + sens); 

        this.service.getRecherche(frequence,type,famille_T,sens).subscribe((res: any) => {
          this.rechercheBackendData = res.data;
          // console.log ('res.data: ', res.data);
         })


      // this.service.getRecherche().subscribe((res: any) => {
      //   this.rechercheBackendData = res.data;
      //   console.log ('res.data: ', res.data);
      // })

  }  // onRecherche()
  
// onExcel()
// permet de créer un fichier 'Excel' contenant les données des fiches 'Synthèse des services'

onExcel():void {
  
   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  



    // console.log ('res.data: ');

      // Do While this.rechercheBackendData.forEach = False


             // Driver code
          // var arr = [ 1, 2, 3, 4, 5 ];
            
          // // printing square of  element
          // arr.forEach(function (value) {
        
    let frequence = this.rechercheFicheSyntheseServicesForm.controls['frequenceSelect'].value;

    let type = this.rechercheFicheSyntheseServicesForm.controls['typeSelect'].value;
  
    let famille = this.rechercheFicheSyntheseServicesForm.controls['familleSelect'].value;
  
    let sens = this.rechercheFicheSyntheseServicesForm.controls['sensSelect'].value;

    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;

    // console.log(" frequence: " + frequence); 
    // console.log(" type: " + type); 
    // console.log(" famille_T: " + famille_T); 
    // console.log(" sens: " + sens);   

    this.service.getRecherche(frequence,type,famille_T,sens).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);

      // console.log ('this.rechercheBackendData: ', this.rechercheBackendData);
  //     console.log(value * value);
          // });

          // this.rechercheBackendData.forEach(function (rechercheBackendData) {
          //       console.log("rechercheBackendData.famille: " + rechercheBackendData.famille);
          //       console.log("rechercheBackendData.frequence: " + rechercheBackendData.frequenceEchange);
          //   });

      



     // Création du workbook Excel

     const workbook = new Excel.Workbook();

    //  const worksheet = workbook.addWorksheet(sheetName);

     const usagers  = workbook.addWorksheet('Usagers');
     const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
     const EXCEL_EXTENSION = '.xlsx';

    let excelFileName: string = "FichierSyntheseServices";
    //  let ligne = 0;

    //  worksheet.addRow([]);

   //  usagers.addRow([]);

    
     usagers.getColumn("A").width = 40;
     usagers.getColumn("B").width = 40;
     usagers.getColumn("C").width = 30;
     usagers.getColumn("D").width = 60;
     usagers.getColumn("E").width = 30;
     usagers.getColumn("F").width = 30;
     usagers.getColumn("G").width = 30;
     usagers.getColumn("H").width = 30;
     usagers.getColumn("I").width = 30;
     usagers.getColumn("J").width = 30;
     usagers.getColumn("K").width = 30;
     usagers.getColumn("L").width = 30;
     usagers.getColumn("M").width = 30;    



     usagers.getCell('A1').value = "Nom du partenaire";
     usagers.getCell('B1').value = "Contrat de service";
     usagers.getCell('C1').value = "Services délivrés";
     usagers.getCell('D1').value = "Description du service";
     usagers.getCell('E1').value = "Type d'échange";
     usagers.getCell('F1').value = "à préciser";
     usagers.getCell('G1').value = "Fréquence des échanges";
     usagers.getCell('H1').value = "à préciser";
     usagers.getCell('I1').value = "Sens des échanges";
     usagers.getCell('J1').value = "Circuit incidents";
     usagers.getCell('K1').value = "à préciser";
     usagers.getCell('L1').value = "Communication DISI";
     usagers.getCell('M1').value = "N° Colibri";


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
       usagers.getCell('M1').font = {bold:true};
       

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
       usagers.getCell('M1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};


            // Driver code
          // var arr = [ 1, 2, 3, 4, 5 ];
            
          // // printing square of  element
          // arr.forEach(function (value) {
          //     console.log(value * value);
          // });

           let ligne = 2;

          //  res.data
        
          // console.log ('this.rechercheBackendData: ', this.rechercheBackendData);

          // this.rechercheBackendData.forEach(function (rechercheBackendData) {          

           this.rechercheBackendData.forEach(function (rechercheBackendData) {                 
           
            // console.log ('rechercheBackendData: ', rechercheBackendData);

             usagers.getCell(ligne,1).value = rechercheBackendData.famille;
             usagers.getCell(ligne,2).value = rechercheBackendData.societe;
             usagers.getCell(ligne,3).value = rechercheBackendData.flux;
             usagers.getCell(ligne,4).value = rechercheBackendData.descriptionFlux;
             usagers.getCell(ligne,5).value = rechercheBackendData.typeEchange;
             usagers.getCell(ligne,6).value = rechercheBackendData.aPreciser2;
             usagers.getCell(ligne,7).value = rechercheBackendData.frequenceEchange;
             usagers.getCell(ligne,8).value = rechercheBackendData.aPreciser;
             usagers.getCell(ligne,9).value = rechercheBackendData.sensEchange;
             usagers.getCell(ligne,10).value = rechercheBackendData.circuitIncident;
             usagers.getCell(ligne,11).value = rechercheBackendData.aPreciser3;
             usagers.getCell(ligne,12).value = rechercheBackendData.communicationDISI;
             usagers.getCell(ligne,13).value = rechercheBackendData.nColibri;
             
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

   }  // onExcel()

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

          }  // Apostrophe

} // export class RechercheFicheSyntheseServicesComponent 

