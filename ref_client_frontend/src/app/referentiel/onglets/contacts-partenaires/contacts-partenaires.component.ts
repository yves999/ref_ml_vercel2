import { Component, OnInit } from '@angular/core';
import { Contact } from '@sharedModels/contact.models';
import { SocietesParId } from '@sharedModels/societe.models';
import { ReferentielApiService } from '../../referentiel-api.service';
import { ReferentielInternalService } from '../../referentiel-internal.service';


const CONTACTS_DATA: Contact[] = [
  {
    nom: "Lohier",
    prenom: "Michael",
    fonction: "Développeur",
    direction: "Logiciels",
    email: "michael@boss.com",
    telephoneMobile: "06.07.35.23.65",
    telephoneFixe: "01.34.64.67.34",
    probleme: "aucun"
  },
  {
    nom: "Lohier",
    prenom: "Michael",
    fonction: "Développeur",
    direction: "Logiciels",
    email: "michael@boss.com",
    telephoneMobile: "06.07.35.23.65",
    telephoneFixe: "01.34.64.67.34",
    probleme: "aucun"
  },
];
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

}
