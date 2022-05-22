import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PartenaireInfomation } from '@sharedModels/partenaire.model';
import { Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { PartenairesApiService } from './partenaires-api.service';

@Component({
  selector: 'app-partenaires',
  templateUrl: './partenaires.component.html',
  styleUrls: ['./partenaires.component.scss']
})
export class PartenairesComponent implements OnInit {

  partenaireInformation: PartenaireInfomation;

  selectedSocieteId: number = Infinity;
  selectedSocieteName$!: Observable<string>;
  selectedFamilleName$!: Observable<string>;


  partenaireForm = new FormGroup({
    'presentationDuClient': new FormControl('', Validators.required),
  });

  constructor(
    private service: PartenairesApiService,
    private referentielInternalService: ReferentielInternalService,
  ) {

    this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
    this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;
    this.partenaireInformation = {
      presentationDuClient: ''
    };
  }

  ngOnInit(): void {
    let partenaireInformation$ =  this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.service.getPartenaireInfomation(selectedSocieteId)
      )
    );

    partenaireInformation$.subscribe((partenaireInformation: PartenaireInfomation) => {
      console.log(partenaireInformation);
      this.partenaireInformation = partenaireInformation;
      this.partenaireForm.controls['presentationDuClient'].setValue(
        this.partenaireInformation.presentationDuClient
      );
    });
  }
}
