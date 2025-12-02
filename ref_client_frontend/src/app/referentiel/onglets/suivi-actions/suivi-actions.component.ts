


import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SuiviActionsInfomation, SuiviActionsOfTable } from '@sharedModels/suiviActions.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SuiviActionsApiService } from './suivi-actions-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'
@Component({
  selector: 'app-suivi-actions',
  templateUrl: './suivi-actions.component.html',
  styleUrls: ['./suivi-actions.component.scss']
})
export class SuiviActionsComponent implements OnInit {

  //  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  familleEdit:  any;
  societeEdit:  any;

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  Chaine_U: string = "";

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;
  statutBackendData: any[] =[];
  rechercheBackendData: any[] =[];
  
T_origine: string = "";
T_descriptionPhenomene: string = "";
T_actionProposee: string = "";
T_responsable: string = "";
T_avancement: string = "";
T_suiviAction: string = "";
T_porteSur: string = "";
T_verificationEfficacite: string = "";

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedSuiviActionsId: number = Infinity;

  suiviActionsFormAttributes: string[];
  displayedColumns: string[];
  suiviActionsData: SuiviActionsOfTable[];
  editingSuiviActionsForm: UntypedFormGroup   ;
  suiviactionsService: any;
  suiviActions: any;
  activitiesBackendData: any;
  activitiesBackendData2: any;

  constructor(private suiviActionsApiService: SuiviActionsApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,) {

      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

      this.suiviActionsFormAttributes = [
        "origine",
        "descriptionPhenomene",
        "actionProposee",
        "responsable",
        "etat",
        "avancement",
        "suiviAction",
        "closLe",
        "datePriseAction",
        "echeanceInitiale",
        "echeanceActualisee",
        "porteSur",
        "verificationEfficacite",
      ];

      this.displayedColumns = [... this.suiviActionsFormAttributes];
      this.displayedColumns.push("buttons");

      this.suiviActionsData = [];

      // this.contratSigneClientData = [];

      this.editingSuiviActionsForm = this.formBuilder.group({
        origine: "",
        descriptionPhenomene: "",
        actionProposee: "",
        responsable: "",
        etat: "",
        avancement: "",
        suiviAction: "",
        closLe: "",
        datePriseAction: "",
        echeanceInitiale: "",
        echeanceActualisee: "",
        porteSur: "",
        verificationEfficacite: "",
      })
  }

      
  // ngOnInit()
  // permet d'initialiser le programme

  ngOnInit(): void {

      
         this.identifiantEdit = localStorage.getItem('identifiantEdit');

          //  getNomPrenom  

          this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Page principale de l'onglet 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   
                    
                    // remplissageJournalLog

                    this.suiviActionsApiService.remplissageJournalLog("Page principale de l'onglet 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('remplissageJournalLog: ' , res); 
                                               
                    })  // remplissageJournalLog                      
                    
            })    //  getNomPrenom  


      // remplissageHistoriquePage       
  
      this.suiviActionsApiService.remplissageHistoriquePage("Onglet Suivi des actions").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' , res);                        
      })  //remplissageHistoriquePage  


    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    // console.log ('identifiantEdit: ', this.identifiantEdit);

    this.suiviActionsApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      // console.log ('res.data[0].statut: ', (res.data[0].statut));

      // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

    })

    this.suiviActionsApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.familleEdit = res.data[0].famille;
  
      // console.log ('res.data[0].famille: ', (res.data[0].famille));
  
      // console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));
  
    })

    this.suiviActionsApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.societeEdit = res.data[0].societe;
  
      // console.log ('res.data[0].societe: ', (res.data[0].societe));
  
      // console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));
  
    })
  
    let suiviActionsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.suiviActionsApiService.getSuiviActionsInfomation(selectedSocieteId).pipe(
          map((suiviActions: SuiviActionsInfomation[]) =>
            // Add a isInDatabaseParam
            suiviActions.map((suiviActions: SuiviActionsInfomation): SuiviActionsOfTable => {
              let suiviActionsTable = {} as SuiviActionsOfTable;
              suiviActionsTable = { ...suiviActions, isInDatabase: true }
               
              //  console.log ("suiviActions: ", suiviActionsTable)

              return suiviActionsTable;
             })
          )
        )
      )
    )

    suiviActionsData$.subscribe((suiviActionsData: SuiviActionsOfTable[]) => {
      this.suiviActionsData = suiviActionsData;      

      //  console.log ("suiviActionsData$: ", suiviActionsData$)
    });

    this.suiviActionsApiService.getAllDataEtat().subscribe((res: any) => {
      this.activitiesBackendData2 = res.data;
      //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
})

  }


  getSelectedActivity(event:any){
    this.editingSuiviActionsForm.controls['etat'].setValue(event.target.value);
  }

   addNewEmptyRowToTable(): void {
    alert( " Bouton 'Créer un enregistrement' Inactif ");
  }

  
  // addNewEmptyRowToTable2()
  // permet de créer un enregistrement concernant l'onglet 'Suivi des actions'


    addNewEmptyRowToTable2(): void {

        //  getNomPrenom  

        this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Création d'un enregistrement, concernant l'onglet 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.suiviActionsApiService.remplissageJournalLog("Création d'un enregistrement, concernant l'onglet 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  

       // origine: "",
      // descriptionPhenomene: "",
      // actionProposee: "",
      // responsable: "",
      // etat: "",
      // avancement: "",
      // suiviAction: "",
      // closLe: "",
      // datePriseAction: "",
      // echeanceInitiale: "",
      // echeanceActualisee: "",
      // porteSur: "",
      // verificationEfficacite: "",

      let newEmptySuiviActions: SuiviActionsOfTable = {
        "origine": "",
        "descriptionPhenomene": "",
        "actionProposee": "",
        "responsable": "",
        "etat": "",
        "avancement": "",
        "suiviAction": "",
        "closLe": "",
        "datePriseAction": "",
        "echeanceInitiale": "",
        "echeanceActualisee": "",
        "porteSur": "",
        "verificationEfficacite": "",
        "id": this.getMaxSuiviActionsId() + 1,
        "indicateurId": Number(this.selectedSocieteId),
        "isInDatabase": false,
       }



      // let newEmptySuiviActions: SuiviActionsOfTable = {
      //   "descriptionPhenomene": "",
      //   "actionProposee": "",
      //   "responsable": "",
      //   "etat": "",
      //   "avancement": "",
      //   "suiviAction": "",
      //   "datePriseAction": "",
      //   "echeanceInitiale": "",
      //   "echeanceActualisee": "",
      //   "porteSur": "",
      //   "verificationEfficacite": "",
      //   "id": this.getMaxSuiviActionsId() + 1,
      //   "indicateurId": Number(this.selectedSocieteId),
      //   "isInDatabase": false,
      //   origine: '',
      //   closLe: ''
      // }
    
      this.suiviActionsData = [... this.suiviActionsData, newEmptySuiviActions];
      this.selectedSuiviActionsId = newEmptySuiviActions.id;
      this.bondValuesOfSuiviActionsToForm(newEmptySuiviActions);
    
      // console.log(`newEmptySuiviActions.id: `, newEmptySuiviActions.id);

      
    let updatedSuiviActions = this.buildSuiviActionsWithForm();

    this.suiviActionsApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSuiviActions).subscribe(() => {
      // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
    });
    
  // location.reload();

    }   // addNewEmptyRowToTable2()

    

    bondValuesOfSuiviActionsToForm(suiviActions: SuiviActionsOfTable): void {
      this.suiviActionsFormAttributes.forEach((attribute: string) => {
        this.editingSuiviActionsForm.controls[attribute]
          .setValue(suiviActions[attribute]);
      });
    }






    getMaxSuiviActionsId(): number {
      if (!this.suiviActionsData.length) {
        return 1
      }
      let maxSuiviActionsId: number = this.suiviActionsData.reduce(
        (previousSuiviActions: SuiviActionsOfTable, currentSuiviActions: SuiviActionsOfTable) => {
          return previousSuiviActions.id < currentSuiviActions.id ?
          currentSuiviActions : previousSuiviActions;
        }
      ).id
      return maxSuiviActionsId;
    }


    onClickDeleteSuiviActions() {
      alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
    } 
  
   
    // onClickDeleteContact2
    // permet de supprimer l'enregistrement de l'onglet 'Suivi des actions'

    onClickDeleteSuiviActions2(clickedSuiviActions: SuiviActionsOfTable): void {

       //  getNomPrenom    

    this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Suppression de l'enregistrement de l'onglet 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.suiviActionsApiService.remplissageJournalLog("Suppression de l'enregistrement de l'onglet 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })    //  getNomPrenom        
  
      if (confirm("Confirmez-vous la suppression ?")) {  
  
        // console.log("clickedSuiviActions: ", clickedSuiviActions);
        // Remove the suiviActions from the UI
        this.suiviActionsData = this.suiviActionsData.filter((suiviActions: SuiviActionsOfTable) =>
          suiviActions.id !== clickedSuiviActions.id
        );
  
  
        // If the suiviActions has previously been stored in database, then call the API
        if (clickedSuiviActions.isInDatabase) {
  
          // console.log(`clickedSuiviActions.id: `, clickedSuiviActions.id);
  
          this.suiviActionsApiService.deleteSuiviActions(clickedSuiviActions.id).subscribe();
        }

        let updatedSuiviActions = this.buildSuiviActionsWithForm();

        this.suiviActionsApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSuiviActions).subscribe(() => {
          // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
        });
        
      // location.reload();
      }
    } // onClickDeleteContact2

    // onClickCancelChanges
    // permet d'annuler la mise à jour des données de l'enregistrement
    //  de l'onglet 'Suivi des actions'

    onClickCancelChanges(): void {

          //  getNomPrenom    

              this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
                      
                                  this.nom = (res.data[0].nom);          
                                  this.prenom = (res.data[0].prenom);                                    
                                  const now = new Date();
                                  const dateFr = now.toLocaleString('fr-FR', {
                                    dateStyle: 'short',
                                    timeStyle: 'short'
                                  });    
                                  console.log ("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                                  // remplissageJournalLog

                                  this.suiviActionsApiService.remplissageJournalLog("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                      ((res: any) => {
                                      // console.log ('resRemplissageHistoriquePage: ' , res); 

                                  })  // remplissageJournalLog
                                  
              })    //  getNomPrenom  

      this.selectedSuiviActionsId = Infinity;
    }  // onClickCancelChanges
    
    onClickEditSuiviActions() {
      alert( " Bouton 'Editer l'enregistrement' Inactif ");
    }
  


  // onClickEditContratSigneClient2
  // permet d'éditer l'enregistrement de l'onglet 'Suivi des actions'

    onClickEditSuiviActions2(clickedSuiviActions: SuiviActionsOfTable): void {

       //  getNomPrenom    

          this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
                  
                  this.nom = (res.data[0].nom);          
                  this.prenom = (res.data[0].prenom);                                    
                  const now = new Date();
                  const dateFr = now.toLocaleString('fr-FR', {
                                dateStyle: 'short',
                                timeStyle: 'short'
                    });    
                    console.log ("Edition de l'enregistrement de l'onglet 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    // remplissageJournalLog

                    this.suiviActionsApiService.remplissageJournalLog("Edition de l'enregistrement de l'onglet 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                  ((res: any) => {
                                  // console.log ('resRemplissageHistoriquePage: ' , res); 

                    })  // remplissageJournalLog
                              
          })  //  getNomPrenom  

      this.selectedSuiviActionsId = clickedSuiviActions.id;
      this.bondValuesOfSuiviActionsToForm(clickedSuiviActions);    
    }  // onClickEditContratSigneClient2
      
    // onClickSaveChanges
    // permet de mettre à jour les données de l'enregistrement
    //  de l'onglet 'Suivi des actions'
  
    onClickSaveChanges(clickedSuiviActions: SuiviActionsOfTable): void {

       //  getNomPrenom    

        this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Mise à jour les données de l'enregistrement de l'onglet 'Suivi des actions': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.suiviActionsApiService.remplissageJournalLog("Mise à jour les données de l'enregistrement de l'onglet 'Suivi des actions': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  

      if (clickedSuiviActions.isInDatabase) {
        this.saveUpdatedSuiviActions(clickedSuiviActions);
      } else {
        this.saveNewSuiviActions(clickedSuiviActions);
      }

      let updatedSuiviActions = this.buildSuiviActionsWithForm();

      this.suiviActionsApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSuiviActions).subscribe(() => {
        // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
      });
      
       // location.reload();

    } // onClickSaveChanges


    saveUpdatedSuiviActions(clickedSuiviActions: SuiviActionsOfTable): void {
      let updatedSuiviActions = this.buildSuiviActionsWithForm();
      updatedSuiviActions.id = clickedSuiviActions.id;

      this.T_origine = updatedSuiviActions.origine;

      this.VerifNul(updatedSuiviActions.origine);
      updatedSuiviActions.origine  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.origine);  
      updatedSuiviActions.origine  = this.Chaine_T;

      this.T_descriptionPhenomene = updatedSuiviActions.descriptionPhenomene;

      this.VerifNul(updatedSuiviActions.descriptionPhenomene);
      updatedSuiviActions.descriptionPhenomene  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.descriptionPhenomene);  
      updatedSuiviActions.descriptionPhenomene  = this.Chaine_T;

      this.T_actionProposee = updatedSuiviActions.actionProposee;

      this.VerifNul(updatedSuiviActions.actionProposee);
      updatedSuiviActions.actionProposee  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.actionProposee);  
      updatedSuiviActions.actionProposee  = this.Chaine_T;

      this.T_responsable = updatedSuiviActions.responsable;
      
      this.VerifNul(updatedSuiviActions.responsable);
      updatedSuiviActions.responsable  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.responsable);  
      updatedSuiviActions.responsable  = this.Chaine_T;

      this.T_avancement = updatedSuiviActions.avancement;

      this.VerifNul(updatedSuiviActions.avancement);
      updatedSuiviActions.avancement  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.avancement);  
      updatedSuiviActions.avancement  = this.Chaine_T;

      this.T_suiviAction = updatedSuiviActions.suiviAction;
          
      this.VerifNul(updatedSuiviActions.suiviAction);
      updatedSuiviActions.suiviAction  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.suiviAction);  
      updatedSuiviActions.suiviAction  = this.Chaine_T;

      this.T_porteSur = updatedSuiviActions.porteSur;

      this.VerifNul(updatedSuiviActions.porteSur);
      updatedSuiviActions.porteSur  = this.Chaine_U;  
      this.Apostrophe(updatedSuiviActions.porteSur);  
      updatedSuiviActions.porteSur  = this.Chaine_T;

      this.T_verificationEfficacite = updatedSuiviActions.verificationEfficacite;
      
      this.VerifNul(updatedSuiviActions.verificationEfficacite);
      updatedSuiviActions.verificationEfficacite  = this.Chaine_U; 
      this.Apostrophe(updatedSuiviActions.verificationEfficacite);  
      updatedSuiviActions.verificationEfficacite  = this.Chaine_T;

      updatedSuiviActions.isInDatabase = true;
      this.suiviActionsApiService.updateSuiviActions(clickedSuiviActions.id, updatedSuiviActions).subscribe(() => {

        updatedSuiviActions.origine  = this.T_origine;
        updatedSuiviActions.descriptionPhenomene = this.T_descriptionPhenomene;
        updatedSuiviActions.actionProposee = this.T_actionProposee;
        updatedSuiviActions.responsable = this.T_responsable;
        updatedSuiviActions.avancement = this.T_avancement;
        updatedSuiviActions.suiviAction = this.T_suiviAction;
        updatedSuiviActions.porteSur = this.T_porteSur;
        updatedSuiviActions.verificationEfficacite = this.T_verificationEfficacite;

        this.updateInterfaceSuiviActionsWith(clickedSuiviActions.id, updatedSuiviActions);
        this.selectedSuiviActionsId = Infinity;
      });

    }
  
    buildSuiviActionsWithForm(): SuiviActionsOfTable {
      let newSuiviActions= {} as SuiviActionsOfTable;
      this.suiviActionsFormAttributes.forEach((attribute: string) => {
        newSuiviActions[attribute] = this.editingSuiviActionsForm.get(attribute)?.value;
      })
      return newSuiviActions
    }
    


    updateInterfaceSuiviActionsWith(
      interfaceSuiviActionsId: number,
      newSuiviActions: SuiviActionsOfTable): void {
      this.suiviActionsData = this.suiviActionsData.map((suiviActions: SuiviActionsOfTable) => {
        if (suiviActions.id !== interfaceSuiviActionsId) {
          return suiviActions;
        }
        return newSuiviActions;
      });
    }
  
      
    saveNewSuiviActions(clickedSuiviActions: SuiviActionsOfTable): void {
      let newSuiviActions = this.buildSuiviActionsWithForm();
      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => newSuiviActions.indicateurId = selectedSocieteId
      );

      this.T_origine =  newSuiviActions.origine;

      this.VerifNul( newSuiviActions.origine);
       newSuiviActions.origine  = this.Chaine_U;
      this.Apostrophe( newSuiviActions.origine);  
       newSuiviActions.origine  = this.Chaine_T;

      this.T_descriptionPhenomene =  newSuiviActions.descriptionPhenomene;

      this.VerifNul( newSuiviActions.descriptionPhenomene);
       newSuiviActions.descriptionPhenomene  = this.Chaine_U;
      this.Apostrophe( newSuiviActions.descriptionPhenomene);  
       newSuiviActions.descriptionPhenomene  = this.Chaine_T;

      this.T_actionProposee =  newSuiviActions.actionProposee;

      this.VerifNul( newSuiviActions.actionProposee);
      newSuiviActions.actionProposee  = this.Chaine_U;
      this.Apostrophe( newSuiviActions.actionProposee);  
      newSuiviActions.actionProposee  = this.Chaine_T;

      this.T_responsable =  newSuiviActions.responsable;
      
      this.VerifNul( newSuiviActions.responsable);
      newSuiviActions.responsable  = this.Chaine_U;
      this.Apostrophe( newSuiviActions.responsable);  
      newSuiviActions.responsable  = this.Chaine_T;

      this.T_avancement =  newSuiviActions.avancement;

      this.VerifNul( newSuiviActions.avancement);
      newSuiviActions.avancement  = this.Chaine_U;
      this.Apostrophe( newSuiviActions.avancement);  
      newSuiviActions.avancement  = this.Chaine_T;

      this.T_suiviAction =  newSuiviActions.suiviAction;
          
      this.VerifNul( newSuiviActions.suiviAction);
      newSuiviActions.suiviAction  = this.Chaine_U;
      this.Apostrophe( newSuiviActions.suiviAction);  
      newSuiviActions.suiviAction  = this.Chaine_T;

      this.T_porteSur =  newSuiviActions.porteSur;

      this.VerifNul( newSuiviActions.porteSur);
      newSuiviActions.porteSur  = this.Chaine_U;  
      this.Apostrophe( newSuiviActions.porteSur);  
      newSuiviActions.porteSur  = this.Chaine_T;

      this.T_verificationEfficacite =  newSuiviActions.verificationEfficacite;
      
      this.VerifNul( newSuiviActions.verificationEfficacite);
      newSuiviActions.verificationEfficacite  = this.Chaine_U; 
      this.Apostrophe( newSuiviActions.verificationEfficacite);  
      newSuiviActions.verificationEfficacite  = this.Chaine_T;

      newSuiviActions.isInDatabase = true;
      this.suiviActionsApiService.createSuiviActions(newSuiviActions).subscribe((createdSuiviId: number) => {
        newSuiviActions.id = createdSuiviId;
        
        newSuiviActions.origine  = this.T_origine;
        newSuiviActions.descriptionPhenomene = this.T_descriptionPhenomene;
        newSuiviActions.actionProposee = this.T_actionProposee;
        newSuiviActions.responsable = this.T_responsable;
        newSuiviActions.avancement = this.T_avancement;
        newSuiviActions.suiviAction = this.T_suiviAction;
        newSuiviActions.porteSur = this.T_porteSur;
        newSuiviActions.verificationEfficacite = this.T_verificationEfficacite;


        this.updateInterfaceSuiviActionsWith(clickedSuiviActions.id, newSuiviActions);
        this.selectedSuiviActionsId = Infinity;
      });
    }
  

 
// onExcel() 
// permet de créer un fichier 'Excel' contenant la description complète 
// de l'onglet 'Suivi des actions'
  
    onExcel() {
              
        //  getNomPrenom

            this.suiviActionsApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                      this.nom = (res.data[0].nom);          
                      this.prenom = (res.data[0].prenom);                                    
                      const now = new Date();
                      const dateFr = now.toLocaleString('fr-FR', {
                        dateStyle: 'short',
                        timeStyle: 'short'
                      });                   
                      console.log ("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Suivi des actions' du contrat sélectionné': ",
                          this.nom + ' ' + this.prenom + ' ' +   dateFr );   
                      
                        // remplissageJournalLog   

                      this.suiviActionsApiService.remplissageJournalLog("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Suivi des actions' du contrat sélectionné': "
                        +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                          ((res: any) => {
                          // console.log ('remplissageJournalLog: ' , res);    
                            
                      })  // remplissageJournalLog 

            })    //  getNomPrenom

        
      // console.log ("onExcel()");
  
      // console.log ("this.selectedSocieteId :" + this.selectedSocieteId);
          
      this.suiviActionsApiService.getRecherche(this.selectedSocieteId).subscribe((res: any) => {
        this.rechercheBackendData = res.data;
        // console.log ('res.data: ', res.data);            
          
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
      
    }   // onExcel()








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



















// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-suivi-actions',
//   templateUrl: './suivi-actions.component.html',
//   styleUrls: ['./suivi-actions.component.scss']
// })
// export class SuiviActionsComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
