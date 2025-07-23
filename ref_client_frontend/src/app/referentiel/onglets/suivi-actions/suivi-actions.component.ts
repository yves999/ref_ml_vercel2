


import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SuiviActionsInfomation, SuiviActionsOfTable } from '@sharedModels/suiviActions.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SuiviActionsApiService } from './suivi-actions-api.service';

@Component({
  selector: 'app-suivi-actions',
  templateUrl: './suivi-actions.component.html',
  styleUrls: ['./suivi-actions.component.scss']
})
export class SuiviActionsComponent implements OnInit {

  familleEdit:  any;
  societeEdit:  any;

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  Chaine_U: string = "";

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;
  statutBackendData: any[] =[];



  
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


  ngOnInit(): void {


    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);

    this.suiviActionsApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      console.log ('res.data[0].statut: ', (res.data[0].statut));

      console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

    })

    this.suiviActionsApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.familleEdit = res.data[0].famille;
  
      console.log ('res.data[0].famille: ', (res.data[0].famille));
  
      console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));
  
    })

    this.suiviActionsApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.societeEdit = res.data[0].societe;
  
      console.log ('res.data[0].societe: ', (res.data[0].societe));
  
      console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));
  
    })
  
    let suiviActionsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.suiviActionsApiService.getSuiviActionsInfomation(selectedSocieteId).pipe(
          map((suiviActions: SuiviActionsInfomation[]) =>
            // Add a isInDatabaseParam
            suiviActions.map((suiviActions: SuiviActionsInfomation): SuiviActionsOfTable => {
              let suiviActionsTable = {} as SuiviActionsOfTable;
              suiviActionsTable = { ...suiviActions, isInDatabase: true }
               
               console.log ("suiviActions: ", suiviActionsTable)

              return suiviActionsTable;
             })
          )
        )
      )
    )

    suiviActionsData$.subscribe((suiviActionsData: SuiviActionsOfTable[]) => {
      this.suiviActionsData = suiviActionsData;      

       console.log ("suiviActionsData$: ", suiviActionsData$)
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

    addNewEmptyRowToTable2(): void {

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
    
    }  

    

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
  
   

    onClickDeleteSuiviActions2(clickedSuiviActions: SuiviActionsOfTable): void {
  
      if (confirm("Confirmez-vous la suppression ?")) {  
  
        console.log("clickedSuiviActions: ", clickedSuiviActions);
        // Remove the suiviActions from the UI
        this.suiviActionsData = this.suiviActionsData.filter((suiviActions: SuiviActionsOfTable) =>
          suiviActions.id !== clickedSuiviActions.id
        );
  
  
        // If the suiviActions has previously been stored in database, then call the API
        if (clickedSuiviActions.isInDatabase) {
  
          console.log(`clickedSuiviActions.id: `, clickedSuiviActions.id);
  
          this.suiviActionsApiService.deleteSuiviActions(clickedSuiviActions.id).subscribe();
        }
      }
    }


    onClickCancelChanges(): void {
      this.selectedSuiviActionsId = Infinity;
    }
    
    onClickEditSuiviActions() {
      alert( " Bouton 'Editer l'enregistrement' Inactif ");
    }
  
    onClickEditSuiviActions2(clickedSuiviActions: SuiviActionsOfTable): void {
      this.selectedSuiviActionsId = clickedSuiviActions.id;
      this.bondValuesOfSuiviActionsToForm(clickedSuiviActions);  
    }


  
    onClickSaveChanges(clickedSuiviActions: SuiviActionsOfTable): void {
      if (clickedSuiviActions.isInDatabase) {
        this.saveUpdatedSuiviActions(clickedSuiviActions);
      } else {
        this.saveNewSuiviActions(clickedSuiviActions);
      }
    }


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
  

    Apostrophe(Chaine_T: any) {

      console.log (' Chaine_T: ', Chaine_T);
  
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
