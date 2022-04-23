import { Component, OnInit } from '@angular/core';
import { Contact } from '@sharedModels/contact.models';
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

  displayedColumns: string[] = [
    'nom',
    'prenom',
    'fonction',
    'direction',
    'email',
    'telephoneMobile',
    'telephoneFixe',
    'probleme',
    'buttons',
  ];

  contactsData: Contact[] = [];

  constructor(
    private apiService: ReferentielApiService,
    private referentielInternalService: ReferentielInternalService
  ) {

  }

  ngOnInit(): void {
    this.apiService.societesById.subscribe(
      (societesParId: SocietesParId) => this.societesById = societesParId
    );
    this.referentielInternalService.selectedSocieteId.subscribe(
      (selectedSocieteId: number) => {
        this.selectedSocieteId = selectedSocieteId;
        this.getSocieteInformation();
        this.updateContactsInformation();
      }
    );

  }
  updateContactsInformation(): void {
    if (this.selectedSocieteId == Infinity) {
      return
    }
    this.apiService.getContactsOfSociete(this.selectedSocieteId).subscribe(
      (contacts: Contact[]) => this.contactsData = contacts
    );
  }

  getSocieteInformation(): void {
    let societeInformation = this.societesById[this.selectedSocieteId];
    if (societeInformation && 'name' in societeInformation) {
      this.selectedSocieteName = societeInformation.name;
      this.selectedFamilleName = societeInformation.famille;
    }
  }

  deleteContact(contactId: number) {
    this.apiService.deleteContact(contactId).subscribe();
    this.updateContactsInformation();
  }

  onClickEditContact(clickedContactId: number) {
    console.log('Edit contact', clickedContactId);
    this.selectedContactId = clickedContactId;
  }

  onClickSaveChanges(clickedContactId: number) {
    console.log('Save contact', clickedContactId);
  }

  onClickCancelChanges() {
    this.selectedContactId = Infinity;
  }
}
