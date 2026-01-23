import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFicheSuiviApiService } from './recherche-fiche-suivi-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-recherche-fiche-suivi',
  templateUrl: './recherche-fiche-suivi.component.html',
  styleUrls: ['./recherche-fiche-suivi.component.scss']
})
export class RechercheFicheSuiviComponent implements OnInit {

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

  rechercheFicheSuiviForm = new UntypedFormGroup({    
    'familleSelect': new UntypedFormControl('', Validators.required),
    'dateSelect': new UntypedFormControl('', Validators.required),
    'natureSelect': new UntypedFormControl('', Validators.required),
    'participantsSelect': new UntypedFormControl('', Validators.required),
    'participantsDSISelect': new UntypedFormControl('', Validators.required),
  });  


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
                    console.log ("Recherche personnalisée des fiches 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche personnalisée des fiches 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
       })    //  getNomPrenom  
    
     // remplissageHistoriquePage 
  
        this.service.remplissageHistoriquePage("Pilotage Suivi de la relation partenariale").subscribe
           ((res: any) => {
              //  console.log ('resRemplissageHistoriquePage: ' , res);                        
         })  //remplissageHistoriquePage  

    // getAllFamille

        this.service.getAllFamille().subscribe((res: any) => {
          this.rechercheFicheSuiviBackendData = res.data;
          // console.log ('this.rechercheFicheSuiviBackendData: ', this.rechercheFicheSuiviBackendData )
        })

    // getAllDate
        
         this.service.getAllDate().subscribe((res: any) => {
          this.rechercheFicheSuiviBackendData2 = res.data;
          // console.log ('this.rechercheFicheSuiviBackendData2: ', this.rechercheFicheSuiviBackendData2 )
        })


    // getAllNature
        
        this.service.getAllNature().subscribe((res: any) => {
          this.rechercheFicheSuiviBackendData3 = res.data;
          // console.log ('this.rechercheFicheSuiviBackendData3: ', this.rechercheFicheSuiviBackendData3 )
        })

     // getAllParticipants
        
        this.service.getAllParticipants().subscribe((res: any) => {
          this.rechercheFicheSuiviBackendData4 = res.data;
          // console.log ('this.rechercheFicheSuiviBackendData4: ', this.rechercheFicheSuiviBackendData4 )
        })

      // getAllParticipantsDSI

      this.service.getAllParticipantsDSI().subscribe((res: any) => {
        this.rechercheFicheSuiviBackendData5 = res.data;
        // console.log ('this.rechercheFicheSuiviBackendData5: ', this.rechercheFicheSuiviBackendData5 )
      })

   }  // ngOnInit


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
                            console.log ("Annuler Recherche personnalisée des fiches 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                            this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches des fiches 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                ((res: any) => {
                                // console.log ('resRemplissageHistoriquePage: ' , res);                        
                            })  //remplissageHistoriquePage                
        })    //  getNomPrenom  

        this.rechercheFicheSuiviForm.reset();
        this.rechercheFicheSuiviForm.controls['familleSelect'].setValue("");
        this.rechercheFicheSuiviForm.controls['dateSelect'].setValue("");
        this.rechercheFicheSuiviForm.controls['natureSelect'].setValue("");
        this.rechercheFicheSuiviForm.controls['participantsSelect'].setValue("");
        this.rechercheFicheSuiviForm.controls['participantsDSISelect'].setValue(""); 

  } //  onAnnuler()


  // onRecherche()
  // Affichage de la recherche personnalisée des fiches 'Suivi de la relation partenariale'

   onRecherche():void {        
    
          this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {   

                              this.nom = (res.data[0].nom);          
                              this.prenom = (res.data[0].prenom);                                    
                              const now = new Date();
                              const dateFr = now.toLocaleString('fr-FR', {
                                dateStyle: 'short',
                                timeStyle: 'short'
                              });                   
                              console.log ("Affichage de la recherche personnalisée des fiches 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                              this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                  ((res: any) => {
                                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
                              })  //remplissageHistoriquePage    
                                         
           })    //  getNomPrenom  

          let famille = this.rechercheFicheSuiviForm.controls['familleSelect'].value;

          let date = this.rechercheFicheSuiviForm.controls['dateSelect'].value;

          let nature = this.rechercheFicheSuiviForm.controls['natureSelect'].value;
        
          let participants = this.rechercheFicheSuiviForm.controls['participantsSelect'].value;
        
          let participantsDSI = this.rechercheFicheSuiviForm.controls['participantsDSISelect'].value;

          this.Apostrophe(famille);
          let famille_T = this.Chaine_T;

          this.Apostrophe(date);
          let date_T = this.Chaine_T;

          this.Apostrophe(nature);
          let nature_T = this.Chaine_T;

          this.Apostrophe(participants);
          let participants_T = this.Chaine_T;
        
          this.Apostrophe(participantsDSI);
          let participantsDSI_T = this.Chaine_T;

          // console.log(" famille: " + famille_T); 
          // console.log(" date: " + date_T);
          // console.log(" nature: " + nature_T);  
          // console.log(" participants: " + participants_T); 
          // console.log(" participantsDSI: " + participantsDSI_T);       

          this.service.getRecherche(famille_T,date_T,nature_T,participants_T,participantsDSI_T).subscribe((res: any) => {
            this.rechercheBackendData = res.data;
            // console.log ('res.data: ', res.data);
          })

     } // onRecherche()

     // onExcel()
     // permet de créer un fichier 'Excel' des fiches 'Suivi de la relation partenariale'

        onExcel():void {
          
            this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });                   
                        console.log ("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res);                        
                        })  //remplissageHistoriquePage                
              })    //  getNomPrenom  

             let famille = this.rechercheFicheSuiviForm.controls['familleSelect'].value;
   
             let date = this.rechercheFicheSuiviForm.controls['dateSelect'].value;
   
             let nature = this.rechercheFicheSuiviForm.controls['natureSelect'].value;
           
             let participants = this.rechercheFicheSuiviForm.controls['participantsSelect'].value;
           
             let participantsDSI = this.rechercheFicheSuiviForm.controls['participantsDSISelect'].value;
   
             this.Apostrophe(famille);
             let famille_T = this.Chaine_T;
   
             this.Apostrophe(date);
             let date_T = this.Chaine_T;
   
             this.Apostrophe(nature);
             let nature_T = this.Chaine_T;
   
             this.Apostrophe(participants);
             let participants_T = this.Chaine_T;
           
             this.Apostrophe(participantsDSI);
             let participantsDSI_T = this.Chaine_T;   
   
            //  console.log(" famille: " + famille_T); 
            //  console.log(" date: " + date_T);
            //  console.log(" nature: " + nature_T);  
            //  console.log(" participants: " + participants_T); 
            //  console.log(" participantsDSI: " + participantsDSI_T);            
   
             this.service.getRecherche(famille_T,date_T,nature_T,participants_T,participantsDSI_T).subscribe((res: any) => {
               this.rechercheBackendData = res.data;
              //  console.log ('res.data: ', res.data);
            
   
               // Création du workbook Excel
   
               const workbook = new Excel.Workbook();
   
               //  const worksheet = workbook.addWorksheet(sheetName);
   
                   const usagers  = workbook.addWorksheet('Usagers');
                   const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                   const EXCEL_EXTENSION = '.xlsx';
   
              //  let excelFileName: string = "FichierSuivi";

               let excelFileName: string = "FichierSuiviRelationPartenariale";
   
               usagers.getColumn("A").width = 60;
               usagers.getColumn("B").width = 60;
               usagers.getColumn("C").width = 30;
               usagers.getColumn("D").width = 30;
               usagers.getColumn("E").width = 60;
               usagers.getColumn("F").width = 60;
               usagers.getColumn("G").width = 100;
               usagers.getColumn("H").width = 30;
   
               usagers.getCell('A1').value = "Nom du partenaire";
               usagers.getCell('B1').value = "Contrat de service";
               usagers.getCell('C1').value = "Date";
               usagers.getCell('D1').value = "Nature";
               usagers.getCell('E1').value = "Participant(s)";
               usagers.getCell('F1').value = "Participant(s) DSI";
               usagers.getCell('G1').value = "Commentaires";
               usagers.getCell('H1').value = "N° Colibri";
           
             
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
   
                //  console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);   
          
                 // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
       
                  this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                                 
                        // console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
           
                       usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                       usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                       usagers.getCell(ligne,3).value = rechercheBackendData.date;
                       usagers.getCell(ligne,4).value = rechercheBackendData.nature;
                       usagers.getCell(ligne,5).value = rechercheBackendData.participants;
                       usagers.getCell(ligne,6).value = rechercheBackendData.participantsDSI;                       
                       usagers.getCell(ligne,7).value = rechercheBackendData.commentaires; 
                       usagers.getCell(ligne,8).value = rechercheBackendData.nColibri;
                       
                                       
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
                 
         } // onExcel()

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

}  // ngOnInit



