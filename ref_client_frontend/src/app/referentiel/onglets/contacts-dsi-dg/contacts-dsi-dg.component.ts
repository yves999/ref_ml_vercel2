import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
// import { ContactDsiDg, ContactDsiDgOfTable } from '@sharedModels/contactPartenaire.models';
import { ContactDsiDg, ContactDsiDgOfTable } from '@sharedModels/contactsDsiDg.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { ContactsDsiDgApiService } from './contacts-dsi-dg-api.service';

@Component({
  selector: 'app-contacts-dsi-dg',
  templateUrl: './contacts-dsi-dg.component.html',
  styleUrls: ['./contacts-dsi-dg.component.scss']
})
export class ContactsDsiDgComponent implements OnInit {

  familleEdit:  any;

  societeEdit:  any;

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  Chaine_U: string = "";

  identifiantEdit:  any;
  statutBackendData: any[] =[];


  
T_nom: string = "";
T_prenom: string = "";
T_fonction: string = "";
T_direction: string = "";
T_email: string = "";
T_telephoneMobile: string = "";
T_telephoneFixe: string = "";
T_probleme: string = "";

  I: number = 0;
  J: number = 0;

  activitiesBackendData: any[] =[];  






  

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedContactId: number = Infinity;

  contactFormAttributes: string[];
  displayedColumns: string[];
  contactsData: ContactDsiDgOfTable[];
  editingContractForm: UntypedFormGroup;
  contactsDsiDgService: any;

  constructor(
    private contactsDsiDgApiService: ContactsDsiDgApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,
  ) {

    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
    )
    this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
    this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

    this.contactFormAttributes = [
      "nom",
      "prenom",
      "fonction",
      "direction",
      "email",
      "abonnement",
      "telephoneMobile",
      "telephoneFixe",
      "probleme",
    ];

    this.displayedColumns = [... this.contactFormAttributes];
    this.displayedColumns.push("buttons");

    this.contactsData = [];

    this.editingContractForm = this.formBuilder.group({
      nom: "",
      prenom: "",
      fonction: "",
      direction: "",
      email: "",
      abonnement: "",
      telephoneMobile: "",
      telephoneFixe: "",
      probleme: "",
    })

  }

  ngOnInit(): void {


    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);

    this.contactsDsiDgApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      console.log ('res.data[0].statut: ', (res.data[0].statut));

      console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

    })

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.contactsDsiDgApiService.getContactsOfSociete(selectedSocieteId).pipe(
          map((contacts: ContactDsiDg[]) =>
            // Add a isInDatabaseParam
            contacts.map((contact: ContactDsiDg): ContactDsiDgOfTable => {
              let contactTable = {} as ContactDsiDgOfTable;
              contactTable = { ...contact, isInDatabase: true }
              return contactTable;
            })
          )
        )
      )
    )

    contactsData$.subscribe((contactsData: ContactDsiDgOfTable[]) => {
      this.contactsData = contactsData;
    });


    this.contactsDsiDgApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.familleEdit = res.data[0].famille;
  
      console.log ('res.data[0].famille: ', (res.data[0].famille));
  
      console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));
  
    })
  


    this.contactsDsiDgApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.societeEdit = res.data[0].societe;
  
      console.log ('res.data[0].societe: ', (res.data[0].societe));
  
      console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));
  
    })
  

    this.contactsDsiDgApiService.getAbonnement().subscribe((res: any) => {
      this.activitiesBackendData = res.data;
    })



  }

  onClickDeleteContact() {
    alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
  } 

  onClickDeleteContact2(clickedContact: ContactDsiDgOfTable): void {

    if (confirm("Confirmez-vous la suppression ?")) {
      // Remove the contact from the UI
      this.contactsData = this.contactsData.filter((contact: ContactDsiDgOfTable) =>
        contact.id !== clickedContact.id
      );

      // If the contact has previously been stored in database, then call the API
      if (clickedContact.isInDatabase) {
        this.contactsDsiDgApiService.deleteContact(clickedContact.id).subscribe();
      }
    } 
  }  

  onClickSaveChanges(clickedContact: ContactDsiDgOfTable): void {
    if (clickedContact.isInDatabase) {
      this.saveUpdatedContact(clickedContact);
    } else {
      this.saveNewContact(clickedContact);
    }
  }

  saveUpdatedContact(clickedContact: ContactDsiDgOfTable): void {
    let updatedContact = this.buildContactWithForm();
    updatedContact.id = clickedContact.id;

    this.T_nom =  updatedContact.nom;

    this.VerifNul(updatedContact.nom);
    updatedContact.nom  = this.Chaine_U;
    this.Apostrophe( updatedContact.nom);
    updatedContact.nom  = this.Chaine_T;

    this.T_prenom =  updatedContact.prenom;

    this.VerifNul(updatedContact.prenom);
    updatedContact.prenom  = this.Chaine_U;
    this.Apostrophe( updatedContact.prenom);
    updatedContact.prenom  = this.Chaine_T;

    this.T_fonction =  updatedContact.fonction;

    this.VerifNul(updatedContact.fonction);
    updatedContact.fonction  = this.Chaine_U;
    this.Apostrophe(updatedContact.fonction);
    updatedContact.fonction  = this.Chaine_T;
    
    this.T_direction =  updatedContact.direction;

    this.VerifNul(updatedContact.direction);
    updatedContact.direction = this.Chaine_U;
    this.Apostrophe( updatedContact.direction);
    updatedContact.direction  = this.Chaine_T;

    this.T_email =  updatedContact.email;
    
    this.VerifNul(updatedContact.email);
    updatedContact.email  = this.Chaine_U;
    this.Apostrophe( updatedContact.email);
    updatedContact.email  = this.Chaine_T;

    this.T_telephoneMobile =  updatedContact.telephoneMobile;

    this.VerifNul(updatedContact.telephoneMobile);
    updatedContact.telephoneMobile  = this.Chaine_U;
    this.Apostrophe( updatedContact.telephoneMobile);
    updatedContact.telephoneMobile  = this.Chaine_T;

    this.T_telephoneFixe =  updatedContact.telephoneFixe;

    this.VerifNul(updatedContact.telephoneFixe);
    updatedContact.telephoneFixe  = this.Chaine_U;
    this.Apostrophe( updatedContact.telephoneFixe);
    updatedContact.telephoneFixe  = this.Chaine_T;

    this.T_probleme =  updatedContact.probleme;

    this.VerifNul(updatedContact.probleme);
    updatedContact.probleme  = this.Chaine_U;
    this.Apostrophe( updatedContact.probleme);
    updatedContact.probleme  = this.Chaine_T;


  


    updatedContact.isInDatabase = true;
    this.contactsDsiDgApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {
      this.updateInterfaceContactWith(clickedContact.id, updatedContact);

      updatedContact.nom  = this.T_nom;
      updatedContact.prenom  = this.T_prenom;
      updatedContact.fonction  = this.T_fonction;
      updatedContact.direction  = this.T_direction;
      updatedContact.email  = this.T_email;
      updatedContact.telephoneMobile  = this.T_telephoneMobile;
      updatedContact.telephoneFixe  = this.T_telephoneFixe;
      updatedContact.probleme  = this.T_probleme;


      this.selectedContactId = Infinity;
    });
  }

  saveNewContact(clickedContact: ContactDsiDgOfTable): void {
    let newContact = this.buildContactWithForm();
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => newContact.indicateurId = selectedSocieteId
    );

    this.T_nom =  newContact.nom;

    
    this.VerifNul(newContact.nom);
    newContact.nom  = this.Chaine_U;
    this.Apostrophe( newContact.nom);
    newContact.nom  = this.Chaine_T;

    this.T_prenom =  newContact.prenom;

    this.VerifNul(newContact.prenom);
    newContact.prenom  = this.Chaine_U;
    this.Apostrophe( newContact.prenom);
    newContact.prenom  = this.Chaine_T;

    this.T_fonction =  newContact.fonction;

    this.VerifNul(newContact.fonction);
    newContact.fonction  = this.Chaine_U;
    this.Apostrophe(newContact.fonction);
    newContact.fonction  = this.Chaine_T;
    
    this.T_direction =  newContact.direction;

    this.VerifNul(newContact.direction);
    newContact.direction = this.Chaine_U;
    this.Apostrophe( newContact.direction);
    newContact.direction  = this.Chaine_T;

    this.T_email =  newContact.email;
    
    this.VerifNul(newContact.email);
    newContact.email  = this.Chaine_U;
    this.Apostrophe( newContact.email);
    newContact.email  = this.Chaine_T;

    this.T_telephoneMobile =  newContact.telephoneMobile;

    this.VerifNul(newContact.telephoneMobile);
    newContact.telephoneMobile  = this.Chaine_U;
    this.Apostrophe( newContact.telephoneMobile);
    newContact.telephoneMobile  = this.Chaine_T;

    this.T_telephoneFixe =  newContact.telephoneFixe;

    this.VerifNul(newContact.telephoneFixe);
    newContact.telephoneFixe  = this.Chaine_U;
    this.Apostrophe( newContact.telephoneFixe);
    newContact.telephoneFixe  = this.Chaine_T;

    this.T_probleme =  newContact.probleme;

    this.VerifNul(newContact.probleme);
    newContact.probleme  = this.Chaine_U;
    this.Apostrophe( newContact.probleme);
    newContact.probleme  = this.Chaine_T;



    newContact.isInDatabase = true;
    this.contactsDsiDgApiService.createContact(newContact).subscribe((createdContactId: number) => {
      newContact.id = createdContactId;


      newContact.nom  = this.T_nom;
      newContact.prenom  = this.T_prenom;
      newContact.fonction  = this.T_fonction;
      newContact.direction  = this.T_direction;
      newContact.email  = this.T_email;
      newContact.telephoneMobile  = this.T_telephoneMobile;
      newContact.telephoneFixe  = this.T_telephoneFixe;
      newContact.probleme  = this.T_probleme;


      this.updateInterfaceContactWith(clickedContact.id, newContact);
      this.selectedContactId = Infinity;
    });
  }

  buildContactWithForm(): ContactDsiDgOfTable {
    let newContact= {} as ContactDsiDgOfTable;
    this.contactFormAttributes.forEach((attribute: string) => {
      newContact[attribute] = this.editingContractForm.get(attribute)?.value;
    })
    return newContact
  }

  updateInterfaceContactWith(
    interfaceContactId: number,
    newContact: ContactDsiDgOfTable): void {
    this.contactsData = this.contactsData.map((contact: ContactDsiDgOfTable) => {
      if (contact.id !== interfaceContactId) {
        return contact;
      }
      return newContact;
    });
  }
  onClickCancelChanges(): void {
    this.selectedContactId = Infinity;
  }


   onClickEditContact() {
    alert( " Bouton 'Editer l'enregistrement' Inactif ");
   }  



  onClickEditContact2(clickedContact: ContactDsiDgOfTable): void {
    this.selectedContactId = clickedContact.id;
    this.bondValuesOfContactToForm(clickedContact);
  }


  bondValuesOfContactToForm(contact: ContactDsiDgOfTable): void {
    this.contactFormAttributes.forEach((attribute: string) => {
      this.editingContractForm.controls[attribute]
        .setValue(contact[attribute]);
    });
  }

  addNewEmptyRowToTable(): void {
    alert( " Bouton 'Créer un enregistrement' Inactif ");
  }



  addNewEmptyRowToTable2(): void {
    let newEmptyContact: ContactDsiDgOfTable = {
      "nom": "",
      "prenom": "",
      "fonction": "",
      "direction": "",
      "email": "",
      "abonnement": "",
      "telephoneMobile": "",
      "telephoneFixe": "",
      "probleme": "",
      "id": this.getMaxContactId() + 1,
      "indicateurId": Number(this.selectedSocieteId),
      "isInDatabase": false,
    }
    this.contactsData = [... this.contactsData, newEmptyContact];
    this.selectedContactId = newEmptyContact.id;
    this.bondValuesOfContactToForm(newEmptyContact);
  }

  getMaxContactId(): number {
    if (!this.contactsData.length) {
      return 1
    }
    let maxContactId: number = this.contactsData.reduce(
      (previousContact: ContactDsiDgOfTable, currentContact: ContactDsiDgOfTable) => {
        return previousContact.id < currentContact.id ?
        currentContact : previousContact;
      }
    ).id
    return maxContactId;
  }

  getSelectedActivity_3(event:any){
    this.editingContractForm.controls['abonnement'].setValue(event.target.value);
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

  getContactsOfSocieteAsc2() {

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
        switchMap((selectedSocieteId: number) =>
          this.contactsDsiDgApiService.getContactsOfSocieteAsc(selectedSocieteId).pipe(
            map((contacts: ContactDsiDg[]) =>
              // Add a isInDatabaseParam
              contacts.map((contact: ContactDsiDg): ContactDsiDgOfTable => {
                let contactTable = {} as ContactDsiDgOfTable;
                contactTable = { ...contact, isInDatabase: true }
                return contactTable;
              })
            )
          )
        )
      )

      contactsData$.subscribe((contactsData: ContactDsiDgOfTable[]) => {
        this.contactsData = contactsData;
      });
  }


  getContactsOfSocieteDesc2() {

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
        switchMap((selectedSocieteId: number) =>
          this.contactsDsiDgApiService.getContactsOfSocieteDesc(selectedSocieteId).pipe(
            map((contacts: ContactDsiDg[]) =>
              // Add a isInDatabaseParam
              contacts.map((contact: ContactDsiDg): ContactDsiDgOfTable => {
                let contactTable = {} as ContactDsiDgOfTable;
                contactTable = { ...contact, isInDatabase: true }
                return contactTable;
              })
            )
          )
        )
      )

      contactsData$.subscribe((contactsData: ContactDsiDgOfTable[]) => {
        this.contactsData = contactsData;
      });
  }










}





