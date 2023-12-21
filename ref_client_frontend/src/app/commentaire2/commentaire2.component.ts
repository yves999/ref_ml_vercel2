


import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {  Router } from '@angular/router';
import { Commentaire2ApiService } from './commentaire2-api.service';

import {NestedTreeControl} from '@angular/cdk/tree';
import {MatTreeNestedDataSource} from '@angular/material/tree';
import { FormControl, FormGroup, Validators } from '@angular/forms';



@Component({
  selector: 'app-commentaire2',
  templateUrl: './commentaire2.component.html',
  styleUrls: ['./commentaire2.component.scss']
})
export class Commentaire2Component implements OnInit {
 
   rechercheBackendData: any;

   commentaire2Form = new FormGroup({

     'id': new FormControl('', Validators.required),
     'nomIdentifiant': new FormControl('', Validators.required),
     'prenomIdentifiant': new FormControl('', Validators.required),
     'dateIdentifiant': new FormControl('', Validators.required),
     'famille': new FormControl('', Validators.required),
     'societe': new FormControl('', Validators.required),
     'nomIdentifiant2': new FormControl('', Validators.required),
     'prenomIdentifiant2': new FormControl('', Validators.required), 
     'dateIdentifiant2': new FormControl('', Validators.required),

   });

  
     id :any;

     editCommentaireId:  any;
    //  router: any;

 //  displayedColumns=['Partenaire','Intitulé du contrat de service','Onglet'];


  

  constructor(private service: Commentaire2ApiService,private router: Router) { }

 
  ngOnInit() { 
   
    this.service.getRecherche().subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      console.log ('res.data: ', res.data);
    })
  
  }

   onGo(id:any) {

        this.id = id;

        localStorage.setItem('commentaireId', this.id);  

        this.editCommentaireId = localStorage.getItem('commentaireId'); 
        console.log ('editCommentaireId: ', this.editCommentaireId);

        this.router.navigate(['/commentaire3'])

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
