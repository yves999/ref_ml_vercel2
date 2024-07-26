


import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {  Router } from '@angular/router';
import { Commentaire2ApiService } from './commentaire2-api.service';

import {NestedTreeControl} from '@angular/cdk/tree';
import {MatTreeNestedDataSource} from '@angular/material/tree';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';



@Component({
  selector: 'app-commentaire2',
  templateUrl: './commentaire2.component.html',
  styleUrls: ['./commentaire2.component.scss']
})
export class Commentaire2Component implements OnInit {
 
   rechercheBackendData: any;
   rechercheBackendData2: any;

   commentaire2Form = new UntypedFormGroup({

     'id': new UntypedFormControl('', Validators.required),
     'nomIdentifiant': new UntypedFormControl('', Validators.required),
     'prenomIdentifiant': new UntypedFormControl('', Validators.required),
     'dateIdentifiant': new UntypedFormControl('', Validators.required),
     'famille': new UntypedFormControl('', Validators.required),
     'societe': new UntypedFormControl('', Validators.required),
     'nomIdentifiant2': new UntypedFormControl('', Validators.required),
     'prenomIdentifiant2': new UntypedFormControl('', Validators.required), 
     'dateIdentifiant2': new UntypedFormControl('', Validators.required),

   });

  
     id :any;

     editCommentaireId:  any;

     editNbFichesCommNonTraitee :any;
  

  constructor(private service: Commentaire2ApiService,private router: Router) { }

 
  ngOnInit() { 
   
    this.service.getRecherche().subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      console.log ('res.data: ', res.data);
    })

    // getRechercheNbFichesComNonTraitee

    this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
      this.rechercheBackendData2 = res.data[0].compteur;
      console.log ('res.data.compteur: ', res.data[0].compteur);


        localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  

        this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
        console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

    })
  
  }

   onGo(id:any) {

        this.id = id;

        localStorage.setItem('commentaireId', this.id);  

        this.editCommentaireId = localStorage.getItem('commentaireId'); 
        console.log ('editCommentaireId: ', this.editCommentaireId);

        this.router.navigate(['/commentaire3'])

   }

   onDel(id:any): void {
  
    if (confirm("Confirmez-vous la suppression ?")) {

        console.log("id: ", id);

        // var f = myObject.GetFile("c:\\mytest.txt");
        // f.Delete();

        // var f = this.service.GetFile("c:\\mytest.txt");
        // f.Delete();
   
        this.service.deleteCommentaire2(id).subscribe();

        this.service.deleteCommentaire2Pj(id).subscribe();

        this.router.navigate(['/commentaire2']).then(() => { window.location.reload(); });
    }

       // getRechercheNbFichesComNonTraitee

       this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
        this.rechercheBackendData2 = res.data[0].compteur;
        console.log ('res.data.compteur: ', res.data[0].compteur);
  
  
          localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
  
          this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
          console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);
  
      })
   
  }

} 










// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-commentaire2',
//   templateUrl: './commentaire2.component.html',
//   styleUrls: ['./commentaire2.component.scss']
// })
// export class Commentaire2Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
