

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IdentificationInfomation } from '@sharedModels/identification.models';
import { IdentificationApiService } from './identification-api.service';


@Component({
  selector: 'app-identification',
  templateUrl: './identification.component.html',
  styleUrls: ['./identification.component.scss']
})

 export class IdentificationComponent implements OnInit {

  identificationInformation: IdentificationInfomation;
  errorMessage: string;

  constructor(
    private service: IdentificationApiService,
    private router:Router
  )  {
    this.identificationInformation = {
      identifiant: '',
      motDePasse: '',
    };

    this.errorMessage = '';
  }

  ngOnInit(): void { }

    utilisateurForm = new FormGroup({
      'identifiant': new FormControl('', Validators.required),
      'motDePasse': new FormControl('', Validators.required),
    });

    onValider() {
      this.service.checkUtilisateurExistance(this.utilisateurForm.value)
        .subscribe((utilisateurExists: Boolean) => {
        if (utilisateurExists) {
          this.router.navigate(['/menu']);
        } else {
          this.errorMessage = `
            Les informations que vous avez entrées sont erronées.
            Veuillez les ressaisir.
          `;
        }
      });
    }

    onAnnuler() {
      if (this.utilisateurForm.valid) {
        this.utilisateurForm.reset();
      }
    }

}
