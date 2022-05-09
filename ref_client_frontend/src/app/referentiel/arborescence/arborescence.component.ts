import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, OnInit } from '@angular/core';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
import { combineLatest, debounceTime, filter, Observable, switchMap } from 'rxjs';
import { ReferentielApiService } from '../referentiel-api.service';
import { ReferentielInternalService } from '../referentiel-internal.service';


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
  ) {
      this.selectedSocieteId$ = this.referentielInternalService.selectedSocieteId$;
    }

  ngOnInit(): void {

    this.route.queryParamMap.pipe(
      filter((urlParameters: Params) =>
        "selectedSocieteId" in urlParameters["params"]
      ),
    ).subscribe((urlParameters: Params) => {
      this.referentielInternalService.changeSelectedSocieteId(
        urlParameters["params"]["selectedSocieteId"]
      )
    });



    // Store the data for the arborescence
    this.apiService.getArborescenceData().subscribe(
      (arborescenceData: Famille[]) =>
        this.dataSource.data = arborescenceData
    );

 
    // Expand the famille that is selected
    this.referentielInternalService.selectedFamilleName$.subscribe(
      (selectedFamilleName: string) => {
        const nodeToExpand: FlatArborescenceNode = this.treeControl.dataNodes.filter(
          node => node.name === selectedFamilleName
        )[0];
        this.treeControl.expand(nodeToExpand);
      }
    )
  }

  hasChild = (_: number, node: FlatArborescenceNode) => node.expandable;


  onClickSociete(event: MouseEvent): void {
    // Remove selected societe class if exist
    const selectedSocieteButton: HTMLElement = document.getElementById(
        this.referentielInternalService.getSelectedSocieteId().toString()
      ) as HTMLElement;
      if (selectedSocieteButton !== null) {
        selectedSocieteButton.classList.remove('selectedSociete');
      }
    let target: HTMLElement = event.target as HTMLElement;
    let clickedSocieteId: number = Number(target.id as string);
    // Set the value of selectedChild
    this.referentielInternalService.changeSelectedSocieteId(clickedSocieteId);
    // Update URL
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        selectedSocieteId: this.referentielInternalService.getSelectedSocieteId()
      },
      queryParamsHandling: 'merge',
      skipLocationChange: false,
    });
  }

}
