import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, OnInit } from '@angular/core';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Famille } from '@sharedModels/societe.models';
import { filter, Observable } from 'rxjs';
import { ReferentielApiService } from '../referentiel-api.service';
import { ReferentielInternalService } from '../referentiel-internal.service';
import { ArborescenceApiService } from './arborescence-api.service';


interface ArborescenceNode {
  name: string;
  id: number;
  children?: ArborescenceNode[]
}

interface FlatArborescenceNode {
  expandable: boolean;
  id: number;
  name: string;
  level: number;
}


@Component({
  selector: 'app-arborescence',
  templateUrl: './arborescence.component.html',
  styleUrls: ['./arborescence.component.scss']
})
export class ArborescenceComponent implements OnInit {


  familleEdit:  any;
  societeEdit:  any;

 i = 1;
  
 id2:any;

 editPositionOng: string | null | undefined;

  private _transformer = (node: ArborescenceNode, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.name,
      id: node.id,
      level: level,
    };

  };

  treeControl = new FlatTreeControl<FlatArborescenceNode>(
    node => node.level,
    node => node.expandable,
  );

  treeFlattener = new MatTreeFlattener(
    this._transformer,
    node => node.level,
    node => node.expandable,
    node => node.children,
  );

  dataSource = new MatTreeFlatDataSource(
    this.treeControl, this.treeFlattener
  );

  selectedSocieteId$: Observable<number>;

  constructor(
    private apiService: ReferentielApiService,
    private referentielInternalService: ReferentielInternalService,
    private router: Router,
    private route: ActivatedRoute,
    private service: ArborescenceApiService,
  ) {
      this.selectedSocieteId$ = this.referentielInternalService.selectedSocieteId$;

    }

  ngOnInit(): void {



    
    this.familleEdit = localStorage.getItem('familleEdit');
    this.societeEdit = localStorage.getItem('societeEdit');

    // console.log ('familleEdit: ', this.familleEdit);
    // console.log ('societeEdit: ', this.societeEdit);
   


    this.route.queryParamMap.pipe(
      filter((urlParameters: Params) =>
        "selectedSocieteId" in urlParameters["params"]
      ),
    ).subscribe((urlParameters: Params) => {
      this.referentielInternalService.changeSelectedSocieteId(
        urlParameters["params"]["selectedSocieteId"]
      )
    });

    // console.log('inside init');
    this.apiService.getArborescenceData().subscribe(
      (arborescenceData: Famille[]) =>
        this.dataSource.data = arborescenceData
    );

    // Expand the famille that is selected
    this.referentielInternalService.selectedFamilleName$.subscribe(
      (selectedFamilleName: string) => {
        this.treeControl.collapseAll();
        const nodeToExpand: FlatArborescenceNode = this.treeControl.dataNodes.filter(
          node => node.name === selectedFamilleName
        )[0];
        this.treeControl.expand(nodeToExpand);
       }
    )

  }

  hasChild = (_: number, node: FlatArborescenceNode) => node.expandable;

  onClickSociete(event: MouseEvent): void {

         

        let target: HTMLElement = event.target as HTMLElement;
        let clickedSocieteId: string = target.id;
        

        // Update URL with the clickedSocieteId
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {
            selectedSocieteId: clickedSocieteId
          },
          queryParamsHandling: 'merge',
          skipLocationChange: false,
        });

        this.service.getFamille(clickedSocieteId).subscribe((res: any) => {

          localStorage.setItem('familleEdit',  res.data[0].famille); 
          // this.familleEdit = localStorage.getItem('familleEdit');
          console.log ('familleEdit: ', this.familleEdit);    
          // location.reload();
        })

       
        this.service.getSociete(clickedSocieteId).subscribe((res: any) => {

          
          localStorage.setItem('societeEdit',  res.data[0].societe); 
          // this.societeEdit = localStorage.getItem('societeEdit');

          // console.log ('societeEdit: ', this.societeEdit);    


          // console.log ('societeEdit: ', this.societeEdit);  
          
          // this.router.navigate(['/referentiel/onglets/partenaires']).then(() => { window.location.reload(); });

          // this.router.navigate(['/referentiel/onglets/partenaires']); 
          
          // location.reload();

          // this.router.navigate(['/referentiel/onglets/partenaires']); 

          // /// location.reload();

          // if (this.i ===  0) {
          //   location.reload();
          //   this.i++;
          // }
          
        })
        

    
//         console.log ('familleEdit: ', this.familleEdit);
//         console.log ('societeEdit: ', this.societeEdit);
// =======
         


//         console.log ('familleEdit2: ', this.familleEdit);
//         console.log ('societeEdit2: ', this.societeEdit);
// >>>>>>> 0c43276aa210ae62bd2988f94c583c51a995150d


        
        this.editPositionOng = localStorage.getItem('positionOng'); 
      
        console.log ('editPositionOng_recherche: ', this.editPositionOng);

       

  }

 

}
