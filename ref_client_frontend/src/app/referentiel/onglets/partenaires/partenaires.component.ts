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
    'societe': new FormControl('', Validators.required),
    'presentationDuClient': new FormControl('', Validators.required),
    'presentationContratService': new FormControl('', Validators.required),
    'contraintes': new FormControl('', Validators.required),
    'contactsPriviligies': new FormControl('', Validators.required),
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
        famille: '',
        societe: '',
        presentationDuClient: '',
        interetASuivreLeClient: '',
        containtesDuClient: '',
        contactsPrivililegies: '',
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
      // this.partenaireForm.controls['famille'].setValue(
      //   this.partenaireInformation.famille
      // );
      this.partenaireForm.controls['societe'].setValue(
        this.partenaireInformation.societe
      );
      this.partenaireForm.controls['presentationDuClient'].setValue(
        this.partenaireInformation.presentationDuClient
      );
      this.partenaireForm.controls['presentationContratService'].setValue(
        this.partenaireInformation.interetASuivreLeClient
      );
      this.partenaireForm.controls['contraintes'].setValue(
        this.partenaireInformation.containtesDuClient
      );
      this.partenaireForm.controls['contactsPriviligies'].setValue(
        this.partenaireInformation.contactsPrivililegies
      );
      this.partenaireForm.controls['principaleAction'].setValue(
        this.partenaireInformation.principaleAction
      );
      this.partenaireForm.controls['principalesAlertes'].setValue(
        this.partenaireInformation.alertes
      );
      
    });

    
  }


  Enregistrer_fiche() {

    // let nowSociete: string = this.partenaireForm.value.selectedSocieteName$;        

    this.service.updateDataIndicateur(this.partenaireForm.value,this.selectedSocieteId).subscribe((res: any) => { 
    
      alert ("La fiche 'Client/Partenaire' " + this.partenaireInformation. societe + " est modifiée")

    })
}


}
