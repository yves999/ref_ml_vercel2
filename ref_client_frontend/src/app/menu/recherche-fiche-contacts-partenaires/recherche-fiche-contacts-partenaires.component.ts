import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFicheContactsPartenairesApiService } from './recherche-fiche-contacts-partenaires-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


@Component({
  selector: 'app-recherche-fiche-contacts-partenaires',
  templateUrl: './recherche-fiche-contacts-partenaires.component.html',
  styleUrls: ['./recherche-fiche-contacts-partenaires.component.scss']
})

export class RechercheFicheContactsPartenairesComponent implements OnInit {

  statutBackendData: any[] =[];

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  successmsg: string = "";
  errormsg: string = "";

  rechercheFicheContactsPartenairesBackendData: any[] =[];
  rechercheFicheContactsPartenairesBackendData2: any[] =[];
  rechercheFicheContactsPartenairesBackendData3: any[] =[];
  rechercheFicheContactsPartenairesBackendData4: any[] =[];
  rechercheFicheContactsPartenairesBackendData5: any[] =[];
  rechercheFicheContactsPartenairesBackendData6: any[] =[];

  rechercheBackendData: any[] =[];
  
  rechercheBackendData2: any[] =[];

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0;

  rechercheFicheContactsPartenairesForm = new UntypedFormGroup({        

    'nomSelect': new UntypedFormControl('', Validators.required),
    'prenomSelect': new UntypedFormControl('', Validators.required),
    'fonctionSelect': new UntypedFormControl('', Validators.required),
    'familleSelect': new UntypedFormControl('', Validators.required),
    'directionSelect': new UntypedFormControl('', Validators.required),
    'envoiCommunicationSelect': new UntypedFormControl('', Validators.required),
         
  });  

  constructor(private service: RechercheFicheContactsPartenairesApiService) { }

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
                    console.log ("Recherche personnalisée des fiches 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche personnalisée des fiches 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
          })    //  getNomPrenom  

        this.service.remplissageHistoriquePage("Pilotage Contacts partenaires").subscribe
        ((res: any) => {
            // console.log ('resRemplissageHistoriquePage: ' ,res);                        
        })  //remplissageHistoriquePage  
        

        this.service.getAllNom().subscribe((res: any) => {

          // this.sitListe.sort((a, b) => (a['NOM DU SITE'] > b['NOM DU SITE']) ? 1 : -1);

          // this.rechercheFicheContactsPartenairesBackendData = res.data.sort((a:any, b:any) => (a['nom'] > b['nom']) ? 1 : -1);
          // console.log ('this.rechercheFicheContactsPartenairesBackendData: ', this.rechercheFicheContactsPartenairesBackendData )

         this.rechercheFicheContactsPartenairesBackendData = res.data;
          //  console.log ('this.rechercheFicheContactsPartenairesBackendData: ', this.rechercheFicheContactsPartenairesBackendData )
        })

        this.service.getAllPrenom().subscribe((res: any) => {
          this.rechercheFicheContactsPartenairesBackendData2 = res.data;
          // console.log ('this.rechercheFicheContactsPartenairesBackendData2: ', this.rechercheFicheContactsPartenairesBackendData2 )
        })
      
        this.service.getAllFonction().subscribe((res: any) => {
          this.rechercheFicheContactsPartenairesBackendData3 = res.data;
          // console.log ('this.rechercheFicheContactsPartenairesBackendData3: ', this.rechercheFicheContactsPartenairesBackendData3 )
        })


        this.service.getAllFamille().subscribe((res: any) => {
          this.rechercheFicheContactsPartenairesBackendData4 = res.data;
          // console.log ('this.rechercheFicheContactsPartenairesBackendData4: ', this.rechercheFicheContactsPartenairesBackendData4 )
        })

  
        this.service.getAllDirection().subscribe((res: any) => {
          this.rechercheFicheContactsPartenairesBackendData5 = res.data;
          // console.log ('this.rechercheFicheContactsPartenairesBackendData5: ', this.rechercheFicheContactsPartenairesBackendData5 )
        })

        this.service.getAllEnvoiCommunication().subscribe((res: any) => {
          this.rechercheFicheContactsPartenairesBackendData6 = res.data;
          // console.log ('this.rechercheFicheContactsPartenairesBackendData6: ', this.rechercheFicheContactsPartenairesBackendData6 )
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
                        console.log ("Annuler Recherche personnalisée des fiches 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res);                        
                        })  //remplissageHistoriquePage                
     })    //  getNomPrenom  

    this.rechercheFicheContactsPartenairesForm.reset();
    this.rechercheFicheContactsPartenairesForm.controls['nomSelect'].setValue("");
    this.rechercheFicheContactsPartenairesForm.controls['prenomSelect'].setValue("");
    this.rechercheFicheContactsPartenairesForm.controls['fonctionSelect'].setValue("");
    this.rechercheFicheContactsPartenairesForm.controls['familleSelect'].setValue("");
    this.rechercheFicheContactsPartenairesForm.controls['directionSelect'].setValue("");
    this.rechercheFicheContactsPartenairesForm.controls['envoiCommunicationSelect'].setValue("");

  } //  onAnnuler()

  // onRecherche()
  // Affichage de la recherche personnalisée des fiches 'Contacts partenaires'

  onRecherche():void {     
    
    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Affichage de la recherche personnalisée des fiches 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
    })    //  getNomPrenom  


    let nom = this. rechercheFicheContactsPartenairesForm.controls['nomSelect'].value;

    let prenom = this.rechercheFicheContactsPartenairesForm.controls['prenomSelect'].value;

    let fonction = this.rechercheFicheContactsPartenairesForm.controls['fonctionSelect'].value;
  
    let famille = this.rechercheFicheContactsPartenairesForm.controls['familleSelect'].value;
  
    let direction = this.rechercheFicheContactsPartenairesForm.controls['directionSelect'].value;

    let envoiCommunication = this.rechercheFicheContactsPartenairesForm.controls['envoiCommunicationSelect'].value;

    this.Apostrophe(nom);
    let nom_T = this.Chaine_T;

    this.Apostrophe(prenom);
    let prenom_T = this.Chaine_T;

    this.Apostrophe(fonction);
    let fonction_T = this.Chaine_T;

    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;

    this.Apostrophe(direction);
    let direction_T = this.Chaine_T;


    // console.log(" nom: " + nom_T); 
    // console.log(" prenom: " + prenom_T);
    // console.log(" fonction: " + fonction_T);  
    // console.log(" famille: " + famille_T); 
    // console.log(" direction: " + direction_T); 

    // direction_T =  direction_T.replace(/\//g,'\\\\/');
    // console.log("  direction_T: " +  direction_T);

    this.service.getRecherche(nom_T,prenom_T,fonction_T,famille_T,direction_T,envoiCommunication).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);

    })

  } //  onRecherche

// onExcel()
// permet de créer un fichier 'Excel'
//  contenant les données des fiches 'Contacts partenaires''

onExcel():void {

        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant les données des fiches 'Contacts partenaires: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant les données des fiches 'Contacts partenaires: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  

        let nom = this. rechercheFicheContactsPartenairesForm.controls['nomSelect'].value;

        let prenom = this.rechercheFicheContactsPartenairesForm.controls['prenomSelect'].value;

        let fonction = this.rechercheFicheContactsPartenairesForm.controls['fonctionSelect'].value;
      
        let famille = this.rechercheFicheContactsPartenairesForm.controls['familleSelect'].value;
      
        let direction = this.rechercheFicheContactsPartenairesForm.controls['directionSelect'].value;

        let envoiCommunication = this.rechercheFicheContactsPartenairesForm.controls['envoiCommunicationSelect'].value;

        this.Apostrophe(nom);
        let nom_T = this.Chaine_T;

        this.Apostrophe(prenom);
        let prenom_T = this.Chaine_T;

        this.Apostrophe(fonction);
        let fonction_T = this.Chaine_T;

        this.Apostrophe(famille);
        let famille_T = this.Chaine_T;

        this.Apostrophe(direction);
        let direction_T = this.Chaine_T;


        // console.log(" nom: " + nom_T); 
        // console.log(" prenom: " + prenom_T);
        // console.log(" fonction: " + fonction_T);  
        // console.log(" famille: " + famille_T); 
        // console.log(" direction: " + direction_T); 

        this.service.getRecherche(nom_T,prenom_T,fonction_T,famille_T,direction_T,envoiCommunication).subscribe((res: any) => {
              this.rechercheBackendData = res.data;
              // console.log ('res.data: ', res.data);
              
            // Création du workbook Excel

                const workbook = new Excel.Workbook();

                //  const worksheet = workbook.addWorksheet(sheetName);
            
                    const usagers  = workbook.addWorksheet('Usagers');
                    const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                    const EXCEL_EXTENSION = '.xlsx';
            
                let excelFileName: string = "FichierContactsPartenaires";

                usagers.getColumn("A").width = 40;
                usagers.getColumn("B").width = 40;
                usagers.getColumn("C").width = 30;
                usagers.getColumn("D").width = 30;
                usagers.getColumn("E").width = 40;
                usagers.getColumn("F").width = 40;
                usagers.getColumn("G").width = 30;
                usagers.getColumn("H").width = 30;
                usagers.getColumn("I").width = 30;
                usagers.getColumn("J").width = 30;
                usagers.getColumn("K").width = 60;           
           
                usagers.getCell('A1').value = "Nom du partenaire";
                usagers.getCell('B1').value = "Contrat de service";
                usagers.getCell('C1').value = "Nom";
                usagers.getCell('D1').value = "Prénom";
                usagers.getCell('E1').value = "Fonction";
                usagers.getCell('F1').value = "Direction";
                usagers.getCell('G1').value = "Adresse e-mail";
                usagers.getCell('H1').value = "Envoi communication";
                usagers.getCell('I1').value = "Téléphone mobile";
                usagers.getCell('J1').value = "Téléphone fixe";
                usagers.getCell('K1').value = "Commentaire";    
           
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
                      
                  let ligne = 2;
           
                     //  res.data
                   
                    //  console.log ('this.rechercheBackendDataEXCEL: ', this.rechercheBackendData);
           
                     // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
           
                      this.rechercheBackendData.forEach(function (rechercheBackendData) {     
                     
                            //  console.log ('this.rechercheBackendDataEXCEL2: ', rechercheBackendData);
           
                            usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                            usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                            usagers.getCell(ligne,3).value = rechercheBackendData.nom;
                            usagers.getCell(ligne,4).value = rechercheBackendData.prenom;
                            usagers.getCell(ligne,5).value = rechercheBackendData.fonction;
                            usagers.getCell(ligne,6).value = rechercheBackendData.direction;
                            usagers.getCell(ligne,7).value = rechercheBackendData.email;
                            usagers.getCell(ligne,8).value = rechercheBackendData.envoiCommunication;
                            usagers.getCell(ligne,9).value = rechercheBackendData.telephoneMobile;
                            usagers.getCell(ligne,10).value = rechercheBackendData.telephoneFixe;
                            usagers.getCell(ligne,11).value = rechercheBackendData.probleme; 
                            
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

  // Apostrophe()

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

  }   // Apostrophe()



}  // export class RechercheFicheContactsPartenairesComponent 
