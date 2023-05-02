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

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  I: number = 0;
  J: number = 0;

  T_presentationDuClient: string = "";
  T_presentationContratService: string = "";
  T_contraintes: string = "";
  T_contactsPrivilegies: string = "";
  T_principaleAction: string = "";
  T_principalesAlertes: string = "";




  partenaireInformation: PartenaireInfomation;

  selectedSocieteId: number = Infinity;
  selectedSocieteName$!: Observable<string>;
  selectedFamilleName$!: Observable<string>;

 
  partenaireForm = new FormGroup({
    'societe': new FormControl('', Validators.required),
    'presentationDuClient': new FormControl('', Validators.required),
    'presentationContratService': new FormControl('', Validators.required),
    'contraintes': new FormControl('', Validators.required),
<<<<<<< HEAD
    'contactsPrivilegies': new FormControl('', Validators.required),
=======
    'contactsPriviligies': new FormControl('', Validators.required),
>>>>>>> backup
    'principaleAction': new FormControl('', Validators.required),
    'principalesAlertes': new FormControl('', Validators.required),
  });
  router: any;


  
  identifiantEdit:  any;

  statutBackendData: any[] =[];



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
<<<<<<< HEAD
        presentationDuClient: '',
        interetASuivreLeClient: '',
        contraintesDuClient: '',
        contactsPrivilegies: '',
        principaleAction: '', 
        alertes: ''
      };
    }
=======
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
>>>>>>> backup

  ngOnInit(): void {


    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);

    this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      console.log ('res.data[0].statut: ', (res.data[0].statut));

      console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
        
      // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

    })




    
    
    let partenaireInformation$ =  this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
            this.service.getPartenaireInfomation(selectedSocieteId)       
      )
    
    );





    // console.log ("ngoninit_selectedSocieteId:", selectedSocieteId)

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
<<<<<<< HEAD
        this.partenaireInformation.contraintesDuClient
      );
      this.partenaireForm.controls['contactsPrivilegies'].setValue(
        this.partenaireInformation.contactsPrivilegies
=======
        this.partenaireInformation.containtesDuClient
      );
      this.partenaireForm.controls['contactsPriviligies'].setValue(
        this.partenaireInformation.contactsPrivililegies
>>>>>>> backup
      );
      this.partenaireForm.controls['principaleAction'].setValue(
        this.partenaireInformation.principaleAction
      );
      this.partenaireForm.controls['principalesAlertes'].setValue(
        this.partenaireInformation.alertes
      );
<<<<<<< HEAD
=======
      
>>>>>>> backup
    });

    
  }


<<<<<<< HEAD
  onClickSavePartenaire() {
    alert( " Bouton 'Enregistrer la fiche' Inactif ");
  }  


  onClickSavePartenaire2() {
    
     console.log('presentationDuClient: ', this.partenaireForm.controls['presentationDuClient'].value) 

     this.T_presentationDuClient = this.partenaireForm.controls['presentationDuClient'].value;
    
     this.Apostrophe(this.partenaireForm.controls['presentationDuClient'].value);
     this.partenaireForm.controls['presentationDuClient'].setValue(this.Chaine_T);

     console.log('presentationDuClient2: ', this.partenaireForm.controls['presentationDuClient'].value) 

     this.T_presentationContratService = this.partenaireForm.controls['presentationContratService'].value;

     this.Apostrophe(this.partenaireForm.controls['presentationContratService'].value);
     this.partenaireForm.controls['presentationContratService'].setValue(this.Chaine_T);

     this.T_contraintes = this.partenaireForm.controls['contraintes'].value;

     this.Apostrophe(this.partenaireForm.controls['contraintes'].value);
     this.partenaireForm.controls['contraintes'].setValue(this.Chaine_T);

     this.T_contactsPrivilegies = this.partenaireForm.controls['contactsPrivilegies'].value;

     this.Apostrophe(this.partenaireForm.controls['contactsPrivilegies'].value);
     this.partenaireForm.controls['contactsPrivilegies'].setValue(this.Chaine_T);


     this.T_principaleAction = this.partenaireForm.controls['principaleAction'].value;

     this.Apostrophe(this.partenaireForm.controls['principaleAction'].value);
     this.partenaireForm.controls['principaleAction'].setValue(this.Chaine_T);

     this.T_principalesAlertes = this.partenaireForm.controls['principalesAlertes'].value;
     
     this.Apostrophe(this.partenaireForm.controls['principalesAlertes'].value);
     this.partenaireForm.controls['principalesAlertes'].setValue(this.Chaine_T);

 
   
    this.service.updatePartenaireInfomation(
      this.partenaireForm.value,
      this.selectedSocieteId).subscribe(() => { 
     
        this.partenaireForm.controls['presentationDuClient'].setValue(this.T_presentationDuClient);
       
        this.partenaireForm.controls['presentationContratService'].setValue(this.T_presentationContratService);
        
        this.partenaireForm.controls['contraintes'].setValue(this.T_contraintes);
       
        this.partenaireForm.controls['contactsPrivilegies'].setValue(this.T_contactsPrivilegies);
      
        this.partenaireForm.controls['principaleAction'].setValue(this.T_principaleAction);
       
        this.partenaireForm.controls['principalesAlertes'].setValue(this.T_principalesAlertes);
    
        alert ("La fiche 'Client/Partenaire' est modifiée")

    })
  }


  Apostrophe(Chaine_T: any) {

    console.log (' Chaine_T: ', Chaine_T);

    this.Chaine_T2 = " ";
    this.I = 0;
    this.J = 0;

    this.J = Chaine_T.length;



    while (this.I < (this.J + 1)) {
        if (Chaine_T.substr(this.I, 1) ===  "'") {
              this.Chaine_T2 = this.Chaine_T2 + "'" + "'"
        }
        else {
              this.Chaine_T2 = this.Chaine_T2 + Chaine_T.substr(this.I, 1)
        }
        this.I++
    }

    this.Chaine_T = this.Chaine_T2.trim()

    // console.log (' Chaine_T: ', Chaine_T);

    // console.log (' J: ', this.Chaine_T);
  }
=======
  Enregistrer_fiche() {

    // let nowSociete: string = this.partenaireForm.value.selectedSocieteName$;        

    this.service.updateDataIndicateur(this.partenaireForm.value,this.selectedSocieteId).subscribe((res: any) => { 
    
      alert ("La fiche 'Client/Partenaire' " + this.partenaireInformation. societe + " est modifiée")

    })
}

>>>>>>> backup

}
