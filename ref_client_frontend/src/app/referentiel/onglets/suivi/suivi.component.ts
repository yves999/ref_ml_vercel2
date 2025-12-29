import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SuiviInfomation, SuiviOfTable } from '@sharedModels/suivi.models';
import { map, Observable, switchMap, tap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SuiviApiService } from './suivi-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


@Component({
  selector: 'app-suivi',
  templateUrl: './suivi.component.html',
  styleUrls: ['./suivi.component.scss']
})
export class SuiviComponent implements OnInit {

  
//  identifiantEdit:  any;
 nom: string | undefined;
 prenom : string | undefined;

  familleEdit:  any;
  societeEdit:  any;

  Chaine_T: string = "";
  Chaine_T2: string = " ";
  Chaine_U: string = "";

  T_participants: string = "";
  T_participantsDSI: string = "";
  T_commentaires: string = "";

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;
  statutBackendData: any[] =[];
  rechercheBackendData: any[] =[];

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string> | undefined;
  selectedFamilleName$: Observable<string> | undefined;
  selectedSuiviId: number = Infinity;

  suiviFormAttributes: string[] ;
  displayedColumns: string[] ;
  suiviData: SuiviOfTable[] ;
  editingSuiviForm: UntypedFormGroup ;
  suiviService: any;
  activitiesBackendData: any;
  activitiesBackendData2: any;

  // contactFormAttributes: string[];
  // displayedColumns: string[];
  // contactsData: ContactPartenaireOfTable[];
  // editingContractForm: FormGroup;
  // contactsPartenairesService: any

  constructor(private suiviApiService: SuiviApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder) {

      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

      this.suiviFormAttributes = [
        "date",
        "nature",
        "participants",
        "participantsDSI",
        "commentaires",
        "nColibri",
        "nColibri_2"
      ];

      this.displayedColumns = [... this.suiviFormAttributes];
      this.displayedColumns.push("buttons");

      this.suiviData = [];

      this.editingSuiviForm = this.formBuilder.group({
        date: "",
        nature: "",
        participants: "",
        participantsDSI: "",
        commentaires: "",
        nColibri: "",
        nColibri_2: ""
      })

  }

      
// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {

         this.identifiantEdit = localStorage.getItem('identifiantEdit');

          //  getNomPrenom  

          this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Page principale de l'onglet 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   
                    
                    // remplissageJournalLog

                    this.suiviApiService.remplissageJournalLog("Page principale de l'onglet 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('remplissageJournalLog: ' , res); 
                                               
                    })  // remplissageJournalLog                      
                    
            })    //  getNomPrenom  


      // remplissageHistoriquePage       
  
      this.suiviApiService.remplissageHistoriquePage("Onglet Suivi de la relation partenariale").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage  
        
      this.identifiantEdit = localStorage.getItem('identifiantEdit');
      // console.log ('identifiantEdit: ', this.identifiantEdit);

      this.suiviApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
        this.statutBackendData = res.data;

        // console.log ('res.data[0].statut: ', (res.data[0].statut));

        // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

      })
  

  this.suiviApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
    this.activitiesBackendData = res.data;

    this.familleEdit = res.data[0].famille;

    // console.log ('res.data[0].famille: ', (res.data[0].famille));

    // console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));

  })

  this.suiviApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
    this.activitiesBackendData = res.data;

    this.societeEdit = res.data[0].societe;

    // console.log ('res.data[0].societe: ', (res.data[0].societe));

    // console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));

  })





    let suiviData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.suiviApiService.getSuiviInfomation(selectedSocieteId).pipe(
          map((suivi: SuiviInfomation[]) =>
            // Add a isInDatabaseParam
            suivi.map((suivi: SuiviInfomation): SuiviOfTable => {
              let suiviTable = {} as SuiviOfTable;
              suiviTable = { ...suivi, isInDatabase: true }
               
              // console.log ("suiviTable: ", suiviTable)

              return suiviTable;
             })
          ),
          tap((v)=>{console.log(v)})
        )
      )
    )  

      suiviData$.subscribe((suiviData: SuiviOfTable[]) => {
        this.suiviData = suiviData;      

        // console.log ("suiviData$: ", suiviData$)

      });

      this.suiviApiService.getAllDataNatureDeLaRencontre().subscribe((res: any) => {
            this.activitiesBackendData2 = res.data;
            //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
      })
   
  } // ngOnInit()

  
  getSelectedActivity(event:any){
    this.editingSuiviForm.controls['nature'].setValue(event.target.value);
  }
  
 addNewEmptyRowToTable(): void {
  alert( " Bouton 'Créer un enregistrement' Inactif ");
 }



  // addNewEmptyRowToTable2()
  // permet de créer un enregistrement concernant l'onglet 'Suivi de la relation partenariale'

  addNewEmptyRowToTable2(): void {
    
     //  getNomPrenom    

        this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    

                        console.log ("Création d'un enregistrement, concernant l'onglet 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.suiviApiService.remplissageJournalLog("Création d'un enregistrement, concernant l'onglet 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        }) // getNomPrenom  

    
    let newEmptySuivi: SuiviOfTable = {
      "date": "",
      "nature": "",
      "participants": "",
      "participantsDSI": "",
      "commentaires": "",
      "nColibri": "",
      "id": this.getMaxSuiviId() + 1,
      "indicateurId": Number(this.selectedSocieteId),
      "isInDatabase": false,
    }
    
    this.suiviData = [... this.suiviData, newEmptySuivi];
    this.selectedSuiviId = newEmptySuivi.id;
    this.bondValuesOfSuiviToForm(newEmptySuivi);

    // console.log(`newEmptySuivi.id: `, newEmptySuivi.id);

    let updatedSuivi = this.buildSuiviWithForm();

    this.suiviApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSuivi).subscribe(() => {
      // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
    });
    
  // location.reload();


  }  


  getMaxSuiviId(): number {
    if (!this.suiviData.length) {
      return 1
    }
    let maxSuiviId: number = this.suiviData.reduce(
      (previousSuivi: SuiviOfTable, currentSuivi: SuiviOfTable) => {
        return previousSuivi.id < currentSuivi.id ?
        currentSuivi : previousSuivi;
      }
    ).id
    return maxSuiviId;
  }


  bondValuesOfSuiviToForm(suivi: SuiviOfTable): void {
    this.suiviFormAttributes.forEach((attribute: string) => {
      this.editingSuiviForm.controls[attribute]
        .setValue(suivi[attribute]);
    });
  }

  onClickEditSuivi() {
    alert( " Bouton 'Editer l'enregistrement' Inactif ");

     alert( " Bouton 'Editer l'enregistrement' Inactif ");

      alert( " Bouton 'Editer l'enregistrement' Inactif ");
   
  }   


    
  
  
  //  onClickEditContact2
  // permet d'éditer l'enregistrement de l'onglet 'Suivi de la relation partenariale'

  onClickEditSuivi2(clickedSuivi: SuiviOfTable): void {

        //  getNomPrenom    

        this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
                
                this.nom = (res.data[0].nom);          
                this.prenom = (res.data[0].prenom);                                    
                const now = new Date();
                const dateFr = now.toLocaleString('fr-FR', {
                              dateStyle: 'short',
                              timeStyle: 'short'
                  });    
                  console.log ("Edition de l'enregistrement de l'onglet 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                  // remplissageJournalLog

                  this.suiviApiService.remplissageJournalLog("Edition de l'enregistrement de l'onglet 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                ((res: any) => {
                                // console.log ('resRemplissageHistoriquePage: ' , res); 

                  })  // remplissageJournalLog
                            
        })    //  getNomPrenom    

    this.selectedSuiviId = clickedSuivi.id;
    this.bondValuesOfSuiviToForm(clickedSuivi); 

  } //  onClickEditContact2


  
  onClickDeleteSuivi() {
    alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
  } 

  // onClickDeleteSuivi2
  // permet de supprimer l'enregistrement de l'onglet ' Suivi de la relation partenariale'


  onClickDeleteSuivi2(clickedSuivi: SuiviOfTable): void {
              
          //  getNomPrenom    

          this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
                      
                      this.nom = (res.data[0].nom);          
                      this.prenom = (res.data[0].prenom);                                    
                      const now = new Date();
                      const dateFr = now.toLocaleString('fr-FR', {
                                    dateStyle: 'short',
                                    timeStyle: 'short'
                        });    
                        console.log ("Suppression de l'enregistrement de l'onglet ' Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.suiviApiService.remplissageJournalLog("Suppression de l'enregistrement de l'onglet ' Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                      ((res: any) => {
                                      // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                                  
           })    //  getNomPrenom  

     
        if (confirm("Confirmez-vous la suppression ?")) {

          // console.log(`clickedSuivi: `, clickedSuivi);

          // console.log(`clickedSuivi.id: `, clickedSuivi.id);

          // Remove the suivi from the UI
          this.suiviData = this.suiviData.filter((suivi: SuiviOfTable) =>
            suivi.id !== clickedSuivi.id
          );

          // If the suivi has previously been stored in database, then call the API
          if (clickedSuivi.isInDatabase) {

            // console.log(`clickedSuivi.id: `, clickedSuivi.id);
            this.suiviApiService.deleteSuivi(clickedSuivi.id).subscribe();
          }

          
            let updatedSuivi = this.buildSuiviWithForm();

            this.suiviApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSuivi).subscribe(() => {
              // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
            });
            
          // location.reload();
        }

  }   // onClickDeleteSuivi2


  saveUpdatedSuivi(clickedSuivi: SuiviOfTable): void {
    let updatedSuivi = this.buildSuiviWithForm();
    updatedSuivi.id = clickedSuivi.id;

    this.T_participants =updatedSuivi.participants;

    this.VerifNul(updatedSuivi.participants);
    updatedSuivi.participants  = this.Chaine_U;
    this.Apostrophe(updatedSuivi.participants);
    updatedSuivi.participants  = this.Chaine_T;

    this.T_participantsDSI = updatedSuivi.participantsDSI;

    this.VerifNul(updatedSuivi.participantsDSI);
    updatedSuivi.participantsDSI  = this.Chaine_U;
    this.Apostrophe(updatedSuivi.participantsDSI);
    updatedSuivi.participantsDSI  = this.Chaine_T;

    this.T_commentaires = updatedSuivi.commentaires;

    this.VerifNul(updatedSuivi.commentaires);
    updatedSuivi.commentaires  = this.Chaine_U;
    this.Apostrophe(updatedSuivi.commentaires);
    updatedSuivi.commentaires  = this.Chaine_T;


    updatedSuivi.isInDatabase = true;

    // console.log(`clickedSuivi.id: `, clickedSuivi.id);

    this.suiviApiService.updateSuivi(clickedSuivi.id, updatedSuivi).subscribe(() => {

      // this.contactsPartenairesApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {

      updatedSuivi.participants  = this.T_participants;
      updatedSuivi.participantsDSI  = this.T_participantsDSI;
      updatedSuivi.commentaires  = this.T_commentaires;

      this.updateInterfaceSuiviWith(clickedSuivi.id, updatedSuivi);
      this.selectedSuiviId = Infinity;
    });
  }

  
 // onClickSaveChanges
 // permet de mettre à jour les données de l'enregistrement
 // de l'onglet 'Suivi de la relation partenariale'

  onClickSaveChanges(clickedSuivi: SuiviOfTable): void {

      //  getNomPrenom    

        this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Mise à jour les données de l'enregistrement de l'onglet 'Suivi de la relation partenariale': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.suiviApiService.remplissageJournalLog("Mise à jour les données de l'enregistrement de l'onglet 'Suivi de la relation partenariale': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  

    if (clickedSuivi.isInDatabase) {
      this.saveUpdatedSuivi(clickedSuivi);
    } else {
      this.saveNewSuivi(clickedSuivi);
    } 

    let updatedSuivi = this.buildSuiviWithForm();

    this.suiviApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSuivi).subscribe(() => {
      // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
    });
    
     // location.reload();

  } // onClickSaveChanges

  onClickCancelChanges(): void {

    
 //  getNomPrenom    

    this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.suiviApiService.remplissageJournalLog("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
    })    //  getNomPrenom  



    this.selectedSuiviId = Infinity;
  }

  buildSuiviWithForm(): SuiviOfTable {
    let newSuivi= {} as SuiviOfTable;
    this.suiviFormAttributes.forEach((attribute: string) => {
      newSuivi[attribute] = this.editingSuiviForm.get(attribute)?.value;
    })
    return newSuivi
  }

  updateInterfaceSuiviWith(
    interfaceSuiviId: number,
    newSuivi: SuiviOfTable): void {
    this.suiviData = this.suiviData.map((suivi: SuiviOfTable) => {
      if (suivi.id !== interfaceSuiviId) {
        return suivi;
      }
      return newSuivi;
    });
  }
 


  saveNewSuivi(clickedSuivi: SuiviOfTable): void {
    let newSuivi = this.buildSuiviWithForm();
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => newSuivi.indicateurId = selectedSocieteId
    );

    this.T_participants =newSuivi.participants;

    this.VerifNul(newSuivi.participants);
    newSuivi.participants  = this.Chaine_U;
    this.Apostrophe(newSuivi.participants);
    newSuivi.participants  = this.Chaine_T;

    this.T_participantsDSI = newSuivi.participantsDSI;

    this.VerifNul(newSuivi.participantsDSI);
    newSuivi.participantsDSI  = this.Chaine_U;
    this.Apostrophe(newSuivi.participantsDSI);
    newSuivi.participantsDSI  = this.Chaine_T;

    this.T_commentaires = newSuivi.commentaires;

    this.VerifNul(newSuivi.commentaires);
    newSuivi.commentaires  = this.Chaine_U;
    this.Apostrophe(newSuivi.commentaires);
    newSuivi.commentaires  = this.Chaine_T;

    newSuivi.isInDatabase = true;
    this.suiviApiService.createSuivi(newSuivi).subscribe((createdSuiviId: number) => {
      newSuivi.id = createdSuiviId;

      newSuivi.participants  = this.T_participants;
      newSuivi.participantsDSI  = this.T_participantsDSI;
      newSuivi.commentaires  = this.T_commentaires;

      this.updateInterfaceSuiviWith(clickedSuivi.id, newSuivi);
      this.selectedSuiviId = Infinity;

      // console.log (' clickedSuivi.id: ', clickedSuivi.id);


    });
  }


// onExcel() 
// permet de créer un fichier 'Excel' contenant la description complète 
// de l'onglet 'Suivi de la relation partenariale' du contrat sélectionné'
  
  onExcel() {

      //  getNomPrenom

      this.suiviApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                  this.nom = (res.data[0].nom);          
                  this.prenom = (res.data[0].prenom);                                    
                  const now = new Date();
                  const dateFr = now.toLocaleString('fr-FR', {
                    dateStyle: 'short',
                    timeStyle: 'short'
                  });                   
                  console.log ("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Suivi de la relation partenariale' du contrat sélectionné': ",
                      this.nom + ' ' + this.prenom + ' ' +   dateFr );   
                  
                    // remplissageJournalLog   

                  this.suiviApiService.remplissageJournalLog("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Suivi de la relation partenariale' du contrat sélectionné': "
                    +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                      ((res: any) => {
                      // console.log ('remplissageJournalLog: ' , res);    
                        
                  })  // remplissageJournalLog 

        })    //  getNomPrenom

        
    // console.log ("onExcel()");

    // console.log ("this.selectedSocieteId :" + this.selectedSocieteId);
        
    this.suiviApiService.getRecherche(this.selectedSocieteId).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);            
        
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
}  // onExcel()


        Apostrophe(Chaine_T: any) {

          // console.log (' Chaine_T: ', Chaine_T);

          this.Chaine_T2 = " ";
          this.I = 0;
          this.J = 0;

          this.J = Chaine_T.length;



          while (this.I < (this.J + 1)) {
              if (Chaine_T.substr(this.I, 1) ===  "'") {
                    this.Chaine_T2 = this.Chaine_T2 + "'" + "'"
              }
              else {
                    this.Chaine_T2 = this.Chaine_T2 + Chaine_T.substr(this.I, 1)
              }
              this.I++
          }

          this.Chaine_T = this.Chaine_T2.trim()

          // console.log (' Chaine_T: ', Chaine_T);

          // console.log (' J: ', this.Chaine_T);
        }


      VerifNul(Chaine_U: any) {

        if (Chaine_U === null) {

          this.Chaine_U = " ";

        }
        else {

          this.Chaine_U = Chaine_U;

        }

    }


}
