import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SuiviInfomation, SuiviOfTable } from '@sharedModels/suivi.models';
import { map, Observable, switchMap, tap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SuiviApiService } from './suivi-api.service';


@Component({
  selector: 'app-suivi',
  templateUrl: './suivi.component.html',
  styleUrls: ['./suivi.component.scss']
})
export class SuiviComponent implements OnInit {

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


  // contactFormAttributes: string[];
  // displayedColumns: string[];
  // contactsData: ContactPartenaireOfTable[];
  // editingContractForm: FormGroup;
  // contactsPartenairesService: any



  constructor(private suiviApiService: SuiviApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,) {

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

  ngOnInit(): void {


    
  this.identifiantEdit = localStorage.getItem('identifiantEdit');
  console.log ('identifiantEdit: ', this.identifiantEdit);

  this.suiviApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
    this.statutBackendData = res.data;

    console.log ('res.data[0].statut: ', (res.data[0].statut));

    console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

  })
  

  this.suiviApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
    this.activitiesBackendData = res.data;

    this.familleEdit = res.data[0].famille;

    console.log ('res.data[0].famille: ', (res.data[0].famille));

    console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));

  })

  this.suiviApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
    this.activitiesBackendData = res.data;

    this.societeEdit = res.data[0].societe;

    console.log ('res.data[0].societe: ', (res.data[0].societe));

    console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));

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

        console.log ("suiviData$: ", suiviData$)
      });

      this.suiviApiService.getAllDataNatureDeLaRencontre().subscribe((res: any) => {
            this.activitiesBackendData = res.data;
            //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
      })
   
  }

  
  getSelectedActivity(event:any){
    this.editingSuiviForm.controls['nature'].setValue(event.target.value);
  }



  
 addNewEmptyRowToTable(): void {
  alert( " Bouton 'Créer un enregistrement' Inactif ");
 }


  addNewEmptyRowToTable2(): void {
    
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
  }  



  onClickEditSuivi2(clickedSuivi: SuiviOfTable): void {
    this.selectedSuiviId = clickedSuivi.id;
    this.bondValuesOfSuiviToForm(clickedSuivi);  
  }


  
  onClickDeleteSuivi() {
    alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
  } 


  onClickDeleteSuivi2(clickedSuivi: SuiviOfTable): void {
     
    if (confirm("Confirmez-vous la suppression ?")) {

      console.log(`clickedSuivi: `, clickedSuivi);

      console.log(`clickedSuivi.id: `, clickedSuivi.id);

      // Remove the suivi from the UI
      this.suiviData = this.suiviData.filter((suivi: SuiviOfTable) =>
        suivi.id !== clickedSuivi.id
      );

      // If the suivi has previously been stored in database, then call the API
      if (clickedSuivi.isInDatabase) {

        // console.log(`clickedSuivi.id: `, clickedSuivi.id);
        this.suiviApiService.deleteSuivi(clickedSuivi.id).subscribe();
      }
    }
  }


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

    console.log(`clickedSuivi.id: `, clickedSuivi.id);

    this.suiviApiService.updateSuivi(clickedSuivi.id, updatedSuivi).subscribe(() => {

      // this.contactsPartenairesApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {

      updatedSuivi.participants  = this.T_participants;
      updatedSuivi.participantsDSI  = this.T_participantsDSI;
      updatedSuivi.commentaires  = this.T_commentaires;

      this.updateInterfaceSuiviWith(clickedSuivi.id, updatedSuivi);
      this.selectedSuiviId = Infinity;
    });
  }

  onClickSaveChanges(clickedSuivi: SuiviOfTable): void {
    if (clickedSuivi.isInDatabase) {
      this.saveUpdatedSuivi(clickedSuivi);
    } else {
      this.saveNewSuivi(clickedSuivi);
    }
  }

  onClickCancelChanges(): void {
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

      console.log (' clickedSuivi.id: ', clickedSuivi.id);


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
