import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ContactPartenaire, ContactPartenaireOfTable } from '@sharedModels/contactPartenaire.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { ContactsDsiDgApiService } from './contacts-dsi-dg-api.service';

@Component({
  selector: 'app-contacts-dsi-dg',
  templateUrl: './contacts-dsi-dg.component.html',
  styleUrls: ['./contacts-dsi-dg.component.scss']
})
export class ContactsDsiDgComponent implements OnInit {

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedContactId: number = Infinity;

  contactFormAttributes: string[];
  displayedColumns: string[];
  contactsData: ContactPartenaireOfTable[];
  editingContractForm: FormGroup;
  contactsPartenairesApiService: any;

  constructor(
    private contactsDsiDgApiService: ContactsDsiDgApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: FormBuilder,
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
      telephoneMobile: "",
      telephoneFixe: "",
      probleme: "",
    })

  }

  ngOnInit(): void {

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.contactsDsiDgApiService.getContactsOfSociete(selectedSocieteId).pipe(
          map((contacts: ContactPartenaire[]) =>
            // Add a isInDatabaseParam
            contacts.map((contact: ContactPartenaire): ContactPartenaireOfTable => {
              let contactTable = {} as ContactPartenaireOfTable;
              contactTable = { ...contact, isInDatabase: true }
              return contactTable;
            })
          )
        )
      )
    )

    contactsData$.subscribe((contactsData: ContactPartenaireOfTable[]) => {
      this.contactsData = contactsData;
    });
  }

  onClickDeleteContact(clickedContact: ContactPartenaireOfTable): void {

    if (confirm("Confirmez-vous la suppression ?")) {
      // Remove the contact from the UI
      this.contactsData = this.contactsData.filter((contact: ContactPartenaireOfTable) =>
        contact.id !== clickedContact.id
      );

      // If the contact has previously been stored in database, then call the API
      if (clickedContact.isInDatabase) {
        this.contactsDsiDgApiService.deleteContact(clickedContact.id).subscribe();
      }
    } 
  }  

  onClickSaveChanges(clickedContact: ContactPartenaireOfTable): void {
    if (clickedContact.isInDatabase) {
      this.saveUpdatedContact(clickedContact);
    } else {
      this.saveNewContact(clickedContact);
    }
  }

  saveUpdatedContact(clickedContact: ContactPartenaireOfTable): void {
    let updatedContact = this.buildContactWithForm();
    updatedContact.id = clickedContact.id;
    updatedContact.isInDatabase = true;
    this.contactsDsiDgApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {
      this.updateInterfaceContactWith(clickedContact.id, updatedContact);
      this.selectedContactId = Infinity;
    });
  }

  saveNewContact(clickedContact: ContactPartenaireOfTable): void {
    let newContact = this.buildContactWithForm();
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => newContact.indicateurId = selectedSocieteId
    );
    newContact.isInDatabase = true;
    this.contactsDsiDgApiService.createContact(newContact).subscribe((createdContactId: number) => {
      newContact.id = createdContactId;
      this.updateInterfaceContactWith(clickedContact.id, newContact);
      this.selectedContactId = Infinity;
    });
  }

  buildContactWithForm(): ContactPartenaireOfTable {
    let newContact= {} as ContactPartenaireOfTable;
    this.contactFormAttributes.forEach((attribute: string) => {
      newContact[attribute] = this.editingContractForm.get(attribute)?.value;
    })
    return newContact
  }

  updateInterfaceContactWith(
    interfaceContactId: number,
    newContact: ContactPartenaireOfTable): void {
    this.contactsData = this.contactsData.map((contact: ContactPartenaireOfTable) => {
      if (contact.id !== interfaceContactId) {
        return contact;
      }
      return newContact;
    });
  }

  onClickCancelChanges(): void {
    this.selectedContactId = Infinity;
  }

  onClickEditContact(clickedContact: ContactPartenaireOfTable): void {
    this.selectedContactId = clickedContact.id;
    this.bondValuesOfContactToForm(clickedContact);
  }

  bondValuesOfContactToForm(contact: ContactPartenaireOfTable): void {
    this.contactFormAttributes.forEach((attribute: string) => {
      this.editingContractForm.controls[attribute]
        .setValue(contact[attribute]);
    });
  }

  addNewEmptyRowToTable(): void {
    let newEmptyContact: ContactPartenaireOfTable = {
      "nom": "",
      "prenom": "",
      "fonction": "",
      "direction": "",
      "email": "",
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
      (previousContact: ContactPartenaireOfTable, currentContact: ContactPartenaireOfTable) => {
        return previousContact.id < currentContact.id ?
        currentContact : previousContact;
      }
    ).id
    return maxContactId;
  }
}





