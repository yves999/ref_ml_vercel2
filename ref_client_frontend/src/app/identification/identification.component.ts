

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IdentificationInfomation } from '@sharedModels/identification.model';
import { Observable, switchMap } from 'rxjs';
import { IdentificationApiService } from './identification-api.service';


@Component({
  selector: 'app-identification',
  templateUrl: './identification.component.html',
  styleUrls: ['./identification.component.scss']
})

 export class IdentificationComponent implements OnInit {

  identificationInformation: IdentificationInfomation;


  constructor(private service: IdentificationApiService, private router:Router)  {
        this.identificationInformation = {
            identifiant: '',
            motDePasse: '',
        };
  }




  
    ngOnInit(): void { }

    readData: any;
    errormsg: any;
    data: any;

    userForm = new FormGroup({
      'identifiant': new FormControl('', Validators.required),
      'motDePasse': new FormControl('', Validators.required),
    });


    onValider() {
        this.service.compteur(this.userForm.value).subscribe((res: { data: any; }) => {
          this.readData = res.data;
                
          if (res.data[0].Compteur === 1 ) {
              this.router.navigate(['/referentiel']);
          }
          else {
            this.errormsg = 'Les informations que vous avez entrées sont erronées. Veuillez les ressaisir.';
          }
        });
    }

   

    onAnnuler() {
             
      if (this.userForm.valid) {
        console.log("Form Submitted!");
        this.userForm.reset();
      }
      
    }


}





// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-identification',
//   templateUrl: './identification.component.html',
//   styleUrls: ['./identification.component.scss']
// })
// export class IdentificationComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
