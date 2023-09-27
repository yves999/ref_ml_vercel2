// import { Component, OnInit } from '@angular/core';


import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ModificationMotPasseApiService } from './modification-mot-passe-api.service';




@Component({
  selector: 'app-modification-mot-passe',
  templateUrl: './modification-mot-passe.component.html',
  styleUrls: ['./modification-mot-passe.component.scss']
})
export class ModificationMotPasseComponent implements OnInit {

  rechercheBackendData: any[] =[]; 

  successmsg: string = "";
  errormsg: string = "";

  identifiantEdit:  any;

  modificationMotPasseForm = new FormGroup({
    'selectedAncienMotPasse': new FormControl('', Validators.required),
    'selectedNouveauMotPasse': new FormControl('', Validators.required),
    'selectedConfirmationMotPasse': new FormControl('', Validators.required),        
  }); 
 

  constructor(private service: ModificationMotPasseApiService) { }

  ngOnInit(): void {

    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);

  }

  onValider():void {

    
      this.service.getRechercheMotDePasse(this.identifiantEdit).subscribe((res: any) => {
        this.rechercheBackendData = res.data;
        console.log ("res.data[0].motDePasse: " +  res.data[0].motDePasse);
     
      
          let ancienMotPasse = this.modificationMotPasseForm.controls['selectedAncienMotPasse'].value;

          let nouveauMotPasse = this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].value;

          let confirmationMotPasse = this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].value;


          if (res.data[0].motDePasse === ancienMotPasse ) {

                // alert( " L'ancien mot de passe " + ancienMotPasse + "  est correct !");

                if (nouveauMotPasse === confirmationMotPasse ) {

             

                  //  this.service.modifMotDePasse(this.identifiantEdit, nouveauMotPasse).subscribe((res: any) => {  
                  //   // this.successmsg = res.message;
                     
                  //  });

                // modifMotDePasse

                   this.service.modifMotDePasse(this.modificationMotPasseForm.value, this.identifiantEdit).subscribe((res: any) => {  
                              
                   });

                   alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est correct !");

                }
             
                else {
                      //  this.errormsg = " Le nouveau mot de passe " + nouveauMotPasse + "  est erroné !"; 

                       alert( " Le nouveau mot de passe " + nouveauMotPasse + "  est erroné !");

                       return;           
                }
             

                          
                  
          }   
          else {

              // this.errormsg = " L'ancien mot de passe " + ancienMotPasse + "  est erroné !"; 

              alert( " L'ancien mot de passe " + ancienMotPasse + "  est erroné !!!!!!");


              return;           
          }

      })    
    
 




  }


  onAnnuler():void {
    
    this.modificationMotPasseForm.reset();   
    this.modificationMotPasseForm.controls['selectedAncienMotPasse'].setValue("");
    this.modificationMotPasseForm.controls['selectedNouveauMotPasse'].setValue("");  
    this.modificationMotPasseForm.controls['selectedConfirmationMotPasse'].setValue("");    
   
  }

}
