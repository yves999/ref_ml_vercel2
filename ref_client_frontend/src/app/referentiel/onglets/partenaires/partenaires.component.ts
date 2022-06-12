import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PartenaireInfomation } from '@sharedModels/partenaire.models';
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
    'societe': new FormControl('', Validators.required),
    'presentationDuClient': new FormControl('', Validators.required),
    'presentationContratService': new FormControl('', Validators.required),
    'contraintes': new FormControl('', Validators.required),
    'contactsPrivilegies': new FormControl('', Validators.required),
    'principaleAction': new FormControl('', Validators.required),
    'principalesAlertes': new FormControl('', Validators.required),
  });

  constructor(
    private service: PartenairesApiService,
    private referentielInternalService: ReferentielInternalService,
  ) {
      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;
      this.partenaireInformation = {
        presentationDuClient: '',
        interetASuivreLeClient: '',
        contraintesDuClient: '',
        contactsPrivilegies: '',
        principaleAction: '', 
        alertes: ''
      };
    }

  ngOnInit(): void {
    let partenaireInformation$ =  this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.service.getPartenaireInfomation(selectedSocieteId)
      )
    );

    partenaireInformation$.subscribe((partenaireInformation: PartenaireInfomation) => {
      this.partenaireInformation = partenaireInformation;
      this.partenaireForm.controls['presentationDuClient'].setValue(
        this.partenaireInformation.presentationDuClient
      );
      this.partenaireForm.controls['presentationContratService'].setValue(
        this.partenaireInformation.interetASuivreLeClient
      );
      this.partenaireForm.controls['contraintes'].setValue(
        this.partenaireInformation.contraintesDuClient
      );
      this.partenaireForm.controls['contactsPrivilegies'].setValue(
        this.partenaireInformation.contactsPrivilegies
      );
      this.partenaireForm.controls['principaleAction'].setValue(
        this.partenaireInformation.principaleAction
      );
      this.partenaireForm.controls['principalesAlertes'].setValue(
        this.partenaireInformation.alertes
      );
    });
  }


  onClickSavePartenaire() {
    console.log('Click')
    this.service.updatePartenaireInfomation(
      this.partenaireForm.value,
      this.selectedSocieteId).subscribe(() => { 
        alert ("La fiche 'Client/Partenaire' est modifiée")
    })
  }

}
