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

  async ngOnInit(): Promise<void> {
    this.apiService.societesByID.subscribe(
      (societesParId: SocietesParId) => this.societesById = societesParId
    );

    this.referentielInternalService.selectedSocieteId.subscribe(
      (selectedSocieteId: number) => {
        this.selectedSocieteId = selectedSocieteId;
        let societeInformation = this.societesById[this.selectedSocieteId];
        if (societeInformation && 'name' in societeInformation) {
          this.selectedSocieteName = societeInformation.name;
          this.selectedFamilleName = societeInformation.famille;
        }
      }
    );

    this.apiService.getContactsOfSociete(1).subscribe(
      (contacts: Contact[]) => this.contactsData = contacts
    );

  }

}
