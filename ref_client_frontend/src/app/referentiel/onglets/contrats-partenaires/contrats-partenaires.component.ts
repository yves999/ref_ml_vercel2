import { Component, OnInit } from '@angular/core';
import { SocietesParId } from '@sharedModels/societe.models';
import { ReferentielApiService } from '../../referentiel-api.service';
import { ReferentielInternalService } from '../../referentiel-internal.service';


export interface Contact {
  nom: string;
  prenom: string;
  fonction: string;
  direction: string;
  email: string;
  telephoneMobile: string;
  telephoneFixe: string;
  probleme: string;
}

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
  selector: 'app-contrats-partenaires',
  templateUrl: './contrats-partenaires.component.html',
  styleUrls: ['./contrats-partenaires.component.scss']
})
export class ContratsPartenairesComponent implements OnInit {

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
  dataSource = CONTACTS_DATA;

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

  }

}
