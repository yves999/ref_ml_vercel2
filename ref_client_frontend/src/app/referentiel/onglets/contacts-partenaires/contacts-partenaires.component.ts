import { Component, OnInit } from '@angular/core';
import { Contact } from '@sharedModels/contact.models';
import { SocietesParId } from '@sharedModels/societe.models';
import { ReferentielApiService } from '../../referentiel-api.service';
import { ReferentielInternalService } from '../../referentiel-internal.service';

interface ContactOfTable extends Contact {
  isInDatabase: boolean;
}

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

  displayedColumns: string[] = [
    "nom",
    "prenom",
    "fonction",
    "direction",
    "email",
    "telephoneMobile",
    "telephoneFixe",
    "probleme",
    "buttons",
  ];

  contactsData: ContactOfTable[] = [];

  constructor(
    private apiService: ReferentielApiService,
    private referentielInternalService: ReferentielInternalService
  ) {

  }

  ngOnInit(): void {
    this.apiService.societesById.subscribe(
      (societesParId: SocietesParId) => {
        this.societesById = societesParId
      });
    this.referentielInternalService.selectedSocieteId.subscribe(
      (selectedSocieteId: number) => {
        this.selectedSocieteId = selectedSocieteId;
        this.getSocieteInformation();
        this.storeContactsInformation();
      }
    );

  }


  storeContactsInformation(): void {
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

  deleteContact(clickedContact: ContactOfTable): void {
    // Remove the contact from the UI
    this.contactsData = this.contactsData.filter((contact: ContactOfTable) =>
      contact.id !== clickedContact.id
      );

    // If the contact has previously been stored in database, then call the API
    if (clickedContact.isInDatabase) {
      this.apiService.deleteContact(clickedContact.id).subscribe();
    }
  }

  onClickEditContact(clickedContactId: number): void {
    this.selectedContactId = clickedContactId;
  }

  onClickSaveChanges(clickedContactId: number):void {
  }

  onClickCancelChanges(): void {
    this.selectedContactId = Infinity;
  }

  getMaxContactId(): number {
    let maxContactId: number = this.contactsData.reduce(
      (previousContact: ContactOfTable, currentContact: ContactOfTable) => {
        return previousContact.id < currentContact.id ?
        currentContact : previousContact;
      }
    ).id
    return maxContactId;
  }

  addNewEmptyRowToTable() {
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
  }

}
