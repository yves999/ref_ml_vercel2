
// import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {  Router } from '@angular/router';
import { RechercheApiService } from './recherche-api.service';

import {NestedTreeControl} from '@angular/cdk/tree';
import {MatTreeNestedDataSource} from '@angular/material/tree';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

import { Component, OnInit } from '@angular/core';
// import { FormControl, FormGroup, Validators } from '@angular/forms';

 
@Component({
  selector: 'app-recherche',
  templateUrl: './recherche.component.html',
  styleUrls: ['./recherche.component.scss']
})
export class RechercheComponent implements OnInit {
 
  
  // public selectedRecherche: any;

  // selectedRecherche: string | undefined;
  // sub: any;

  activityForm = new UntypedFormGroup({
    
    'id': new UntypedFormControl('', Validators.required),
    'famille': new UntypedFormControl('', Validators.required),
    'societe': new UntypedFormControl('', Validators.required),
    'Onglet': new UntypedFormControl('', Validators.required),
  
 });



  editRechercheSelected:  any;
  rechercheBackendData: any;
  editPositionArbo: any ;
  id :any;
  displayedColumns=['Partenaire','Intitulé du contrat de service','Onglet'];
  id2: any;
  editPositionOng: string | null | undefined;
 
   constructor(private rechercheApiService: RechercheApiService,private router: Router) { }

  // constructor(private activatedRoute: ActivatedRoute) {}
 
  ngOnInit() {
    // let selectedRecherche = this.route.snapshot.paramMap.get('selectedRecherche');


    // this.editID = parseInt(localStorage.getItem('curID')!, 10);

  
    this.editRechercheSelected = localStorage.getItem('rechercheSelected');


    console.log ('editRechercheSelected: ', this.editRechercheSelected);

   
    this.rechercheApiService.getRecherche(this.editRechercheSelected).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      console.log ('res.data: ', res.data);
     })
  
}

  
  // onGo() {}

  onGo(id:any,id2:any) {

          // location.reload();

          //  window.location.reload()

          this.id = id;

          this.id2 = id2;

          localStorage.setItem('positionArbo', this.id);  

          localStorage.setItem('positionOng', this.id2);  

          console.log ('this.id: ', this.id);

          console.log ('this.id2: ', this.id2);


          this.editPositionArbo = localStorage.getItem('positionArbo'); 
          this.editPositionOng = localStorage.getItem('positionOng'); 

          console.log ('editPositionArb_recherche: ', this.editPositionArbo);

          console.log ('editPositionOng_recherche: ', this.editPositionOng);

          //  location.reload()


          // this.router.navigate(['rtc/rtcs']).then(() => { window.location.reload(); });


          this.router.navigate(['/referentiel']).then(() => { window.location.reload(); });


        

    
    

    // this.router.navigateByUrl("/reload");

    // window.location.reload()

    

}
  
  // ngOnInit() {
  //    this.route.params.subscribe(params => {
  //    this.selectedRecherche = params['selectedRecherche'];
  //    });
  //    console.log(this.selectedRecherche);
  //  }


  //  capital: string | undefined;
   
   
  //  constructor(private route: ActivatedRoute) { }
   
  //  ngOnInit() {
  //    this.route.queryParams.subscribe(
  //      params => {
  //        this.capital =  params['capital'];
  //     }
  //    )
  //  }

}







// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-recherche',
//   templateUrl: './recherche.component.html',
//   styleUrls: ['./recherche.component.scss']
// })
// export class RechercheComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }




