import { Component, OnInit } from '@angular/core';
import { SocietesParId } from '@sharedModels/societe.models';
import { firstValueFrom, lastValueFrom } from 'rxjs';
import { ReferentielApiService } from '../../referentiel-api.service';
import { ReferentielInternalService } from '../../referentiel-internal.service';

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
