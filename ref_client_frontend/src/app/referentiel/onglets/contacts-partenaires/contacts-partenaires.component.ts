import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Contact, ContactOfTable } from '@sharedModels/contact.models';
import { SocietesParId } from '@sharedModels/societe.models';
import { ReferentielApiService } from '../../referentiel-api.service';
import { ReferentielInternalService } from '../../referentiel-internal.service';

@Component({
  selector: 'app-contacts-partenaires',
  templateUrl: './contacts-partenaires.component.html',
  styleUrls: ['./contacts-partenaires.component.scss']
})
export class ContactsPartenairesComponent implements OnInit {

  societesById: SocietesParId = {};
  selectedSocieteId: number = Infinity;
  selectedSocieteName: string = '';
  selectedFamilleName: string = '';
  selectedContactId: number = Infinity;

  contactFormAttributes: string[];
  displayedColumns: string[];
  contactsData: ContactOfTable[] = [];
  editingContractForm: FormGroup;

  constructor(
    private apiService: ReferentielApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: FormBuilder,
  ) {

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
    this.referentielInternalService.societesById$.subscribe(
      (societesParId: SocietesParId) => {
        this.societesById = societesParId
      });
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => {
        this.selectedSocieteId = selectedSocieteId;
        this.getSocieteInformation();
        this.getAllContactsInformation();
      }
    );
  }

  getAllContactsInformation(): void {
    if (this.selectedSocieteId == Infinity) {
      return
    }
    this.apiService.getContactsOfSociete(this.selectedSocieteId).subscribe(
      (contacts: Contact[]) => {
        this.contactsData = contacts.map(
          (contact: Contact): ContactOfTable => {
            let contactTable = {} as ContactOfTable;
            contactTable = { ...contact, isInDatabase: true }
            return contactTable;
        })
      }
    );
  }

  getSocieteInformation(): void {
    let societeInformation = this.societesById[this.selectedSocieteId];
    if (societeInformation && 'name' in societeInformation) {
      this.selectedSocieteName = societeInformation.name;
      this.selectedFamilleName = societeInformation.famille;
    }
  }

  onClickDeleteContact(clickedContact: ContactOfTable): void {
    // Remove the contact from the UI
    this.contactsData = this.contactsData.filter((contact: ContactOfTable) =>
      contact.id !== clickedContact.id
    );

    // If the contact has previously been stored in database, then call the API
    if (clickedContact.isInDatabase) {
      this.apiService.deleteContact(clickedContact.id).subscribe();
    }
  }

  onClickEditContact(clickedContact: ContactOfTable): void {
    this.selectedContactId = clickedContact.id;
    this.bondValuesOfContactToForm(clickedContact);

  }

  bondValuesOfContactToForm(contact: ContactOfTable): void {
    this.contactFormAttributes.forEach((attribute: string) => {
      this.editingContractForm.controls[attribute]
        .setValue(contact[attribute]);
    });
  }

  buildContactWithForm(): ContactOfTable {
    let newContact= {} as ContactOfTable;
    this.contactFormAttributes.forEach((attribute: string) => {
      newContact[attribute] = this.editingContractForm.get(attribute)?.value;
    })
    return newContact
  }

  updateInterfaceContactWith(
    interfaceContactId: number,
    newContact: ContactOfTable): void {
    this.contactsData = this.contactsData.map((contact: ContactOfTable) => {
      if (contact.id !== interfaceContactId) {
        return contact;
      }
      return newContact;
    });
  }

  saveNewContact(clickedContact: ContactOfTable): void {
    let newContact = this.buildContactWithForm();
    newContact.indicateurId = this.selectedSocieteId;
    newContact.isInDatabase = true;
    this.apiService.createContact(newContact).subscribe((createdContactId: number) => {
      newContact.id = createdContactId;
      this.updateInterfaceContactWith(clickedContact.id, newContact);
      this.selectedContactId = Infinity;
    });
  }

  saveUpdatedContact(clickedContact: ContactOfTable): void {
    let updatedContact = this.buildContactWithForm();
    updatedContact.id = clickedContact.id;
    updatedContact.isInDatabase = true;
    this.apiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {
      this.updateInterfaceContactWith(clickedContact.id, updatedContact);
      this.selectedContactId = Infinity;
    });
  }

  onClickSaveChanges(clickedContact: ContactOfTable): void {
    if (clickedContact.isInDatabase) {
      this.saveUpdatedContact(clickedContact);
    } else {
      this.saveNewContact(clickedContact);
    }
  }

  onClickCancelChanges(): void {
    this.selectedContactId = Infinity;
  }

  getMaxContactId(): number {
    if (!this.contactsData.length) {
      return 1
    }
    let maxContactId: number = this.contactsData.reduce(
      (previousContact: ContactOfTable, currentContact: ContactOfTable) => {
        return previousContact.id < currentContact.id ?
        currentContact : previousContact;
      }
    ).id
    return maxContactId;
  }

  addNewEmptyRowToTable(): void {
    let newEmptyContact: ContactOfTable = {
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

}
