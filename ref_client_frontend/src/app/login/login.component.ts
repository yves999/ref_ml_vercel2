
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginInfomation } from '@sharedModels/login.model';
import { jwtDecode } from 'jwt-decode';
import { LoginApiService } from './login-api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent implements OnInit {
  
  
   identifiantEdit:  any;  
   

  loginInformation: LoginInfomation;
  errorMessage: string;

  constructor(
    private service: LoginApiService,
    private router:Router
  )  {
    this.loginInformation = {
      identifiant: '',     
    };

    this.errorMessage = '';
  }

  ngOnInit(): void { }

    utilisateurForm = new FormGroup({
      'identifiant': new FormControl('', Validators.required)     
    });


    

    onValider() {
      
      this.service.checkUtilisateurExistance(this.utilisateurForm.value)
        .subscribe((utilisateurExists: Boolean) => {
        if (utilisateurExists) {

          localStorage.setItem('identifiantEdit', this.utilisateurForm.controls['identifiant'].value);   

          this.identifiantEdit = localStorage.getItem('identifiantEdit');


          console.log ('identifiantEdit: ', this.identifiantEdit);
      
          this.router.navigate(['/menu']);
        } else {
          this.errorMessage = `
            Vous n'êtes pas habilité pour vous connecter sur l'application 'Ref_Client'
          `;
        }
      });
    }


    onConnect = (token: any, refreshToken: boolean) => {
      const idToken: any = jwtDecode(token['id_token']);
      const email = idToken.email;
      // let dgsd  = idToken.sub.toUpperCase();

      let dgsd  = idToken.sub;

      console.log ("dgsd: ", dgsd   )

    }

} 




// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })


// export class LoginComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
