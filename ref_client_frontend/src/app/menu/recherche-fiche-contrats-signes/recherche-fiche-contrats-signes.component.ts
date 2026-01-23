import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFicheContratsSignesApiService } from './recherche-fiche-contrats-signes-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


@Component({
  selector: 'app-recherche-fiche-contrats-signes',
  templateUrl: './recherche-fiche-contrats-signes.component.html',
  styleUrls: ['./recherche-fiche-contrats-signes.component.scss']
})


export class RechercheFicheContratsSignesComponent implements OnInit {

  statutBackendData: any[] =[];
  
  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  successmsg: string = "";
  errormsg: string = "";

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

  rechercheFicheContratsSignesForm = new UntypedFormGroup({    
    'typeEngagementSelect': new UntypedFormControl('', Validators.required),
    'concluSelect': new UntypedFormControl('', Validators.required),
    'echeanceSelect': new UntypedFormControl('', Validators.required),
    'familleSelect': new UntypedFormControl('', Validators.required),         
  });  

  

  constructor(private service: RechercheFicheContratsSignesApiService) { }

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
                    console.log ("Recherche personnalisée des fiches 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche personnalisée des fiches 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
      }) //  getNomPrenom 

     // remplissageHistoriquePage 
  
     this.service.remplissageHistoriquePage("Pilotage Contrats signés").subscribe
     ((res: any) => {
        //  console.log ('resRemplissageHistoriquePage: ' + res);                        
     })  //remplissageHistoriquePage  


    this.service.getTypeEngagement().subscribe((res: any) => {
      this.rechercheFicheContratsSignesBackendData = res.data;
      // console.log ('this.rechercheFicheContratsSignesBackendData: ', this.rechercheFicheContratsSignesBackendData)
    }) 

    this.service.getConclu().subscribe((res: any) => {
      this.rechercheFicheContratsSignesBackendData2 = res.data;
      // console.log ('this.rechercheFicheContratsSignesBackendData2: ', this.rechercheFicheContratsSignesBackendData2)
    }) 

    this.service.getEcheance().subscribe((res: any) => {
      this.rechercheFicheContratsSignesBackendData3 = res.data;
      // console.log ('this.rechercheFicheContratsSignesBackendData3: ', this.rechercheFicheContratsSignesBackendData3)
    }) 

    this.service.getAllFamille().subscribe((res: any) => {
      this.rechercheFicheContratsSignesBackendData4 = res.data;
      // console.log ('this.rechercheFicheContratsSignesBackendData4: ', this.rechercheFicheContratsSignesBackendData4 )
    })

  } // ngOnInit

  //  onAnnuler()
  //  permet de mettre à blanc les rubriques du formulaire 
  // 'Recherche personnalisée des fiches 'Contrats signés' 

  onAnnuler():void {

   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });                   
                        console.log ("Annuler Recherche personnalisée des fiches 'Contrats signés' : ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches 'Contrats signés' : " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res);                        
                        })  //remplissageHistoriquePage                
     }) //  getNomPrenom      

    this.rechercheFicheContratsSignesForm.reset();
    this.rechercheFicheContratsSignesForm.controls['typeEngagementSelect'].setValue("");
    this.rechercheFicheContratsSignesForm.controls['concluSelect'].setValue("");
    this.rechercheFicheContratsSignesForm.controls['familleSelect'].setValue("");
    this.rechercheFicheContratsSignesForm.controls['echeanceSelect'].setValue("");

  } //  onAnnuler()
  
  // onRecherche()
  // Affichage de la recherche personnalisée des fiches 'Contrats signés'

  onRecherche():void {     
    
   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Affichage de la recherche personnalisée des fiches 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
    })    //  getNomPrenom  


    let typeEngagement = this. rechercheFicheContratsSignesForm.controls['typeEngagementSelect'].value;

    let conclu = this.rechercheFicheContratsSignesForm.controls['concluSelect'].value;

    let echeance = this.rechercheFicheContratsSignesForm.controls['echeanceSelect'].value;
  
    let famille = this.rechercheFicheContratsSignesForm.controls['familleSelect'].value;
  
   
    this.Apostrophe(typeEngagement);
    let typeEngagement_T = this.Chaine_T;

    this.Apostrophe(conclu);
    let conclu_T = this.Chaine_T;

    this.Apostrophe(echeance);
    let echeance_T = this.Chaine_T;

    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;

    this.service.getRecherche(typeEngagement_T,conclu_T,echeance_T,famille_T).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);
    })
  }  // onRecherche()
  
// onExcel()
// permet de créer un fichier 'Excel' contenant les données des fiches 'Contrats signés'

      onExcel():void {
        
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données de la Recherche personnalisée des fiches 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  

        let typeEngagement = this. rechercheFicheContratsSignesForm.controls['typeEngagementSelect'].value;

        let conclu = this.rechercheFicheContratsSignesForm.controls['concluSelect'].value;
    
        let echeance = this.rechercheFicheContratsSignesForm.controls['echeanceSelect'].value;
      
        let famille = this.rechercheFicheContratsSignesForm.controls['familleSelect'].value;
      
       
        this.Apostrophe(typeEngagement);
        let typeEngagement_T = this.Chaine_T;
    
        this.Apostrophe(conclu);
        let conclu_T = this.Chaine_T;
    
        this.Apostrophe(echeance);
        let echeance_T = this.Chaine_T;
    
        this.Apostrophe(famille);
        let famille_T = this.Chaine_T;

        this.service.getRecherche(typeEngagement_T,conclu_T,echeance_T,famille_T).subscribe((res: any) => {
          
            this.rechercheBackendData = res.data;
            // console.log ('this.rechercheBackendDataEXCEL: ', this.rechercheBackendData);
            // console.log ('res.data: ', res.data);        

            // Création du workbook Excel

            const workbook = new Excel.Workbook();

            //  const worksheet = workbook.addWorksheet(sheetName);

                const usagers  = workbook.addWorksheet('Usagers');
                const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "FichierContratSigne";

            usagers.getColumn("A").width = 60;
            usagers.getColumn("B").width = 60;
            usagers.getColumn("C").width = 100;
            usagers.getColumn("D").width = 30;
            usagers.getColumn("E").width = 30;
            usagers.getColumn("F").width = 30;

            usagers.getCell('A1').value = "Nom du partenaire";
            usagers.getCell('B1').value = "Contrat de service";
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


            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        
             let ligne = 2;

              // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);
       
              // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
    
               this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                    //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
        
                    usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                    usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                    usagers.getCell(ligne,3).value = rechercheBackendData.typeEngagement;
                    usagers.getCell(ligne,4).value = rechercheBackendData.conclu;
                    // usagers.getCell(ligne,4).value = rechercheBackendData.conclu.toLocaleDateString('fr', { day: 'numeric' });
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

} // export class RechercheFicheContratsSignesComponent