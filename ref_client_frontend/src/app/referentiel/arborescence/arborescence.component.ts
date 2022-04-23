import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, OnInit } from '@angular/core';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { ApiResponse } from '@sharedModels/api.models';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
import { ReferentielApiService } from '../referentiel-api.service';
import { ReferentielInternalService } from '../referentiel-internal.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { lastValueFrom, of } from 'rxjs';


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

  selectedSocieteId = Infinity;
  societesParId: SocietesParId = {};
  selectedFamilleName: string = '';

  constructor(
    private apiService: ReferentielApiService,
    private referentielInternalService: ReferentielInternalService,
    private router: Router,
    private route: ActivatedRoute,
  ) {

    Promise.all([
      this.loadArborescenceData(),
      this.loadSocieteById(),
    ]).then(_ => {
      this.loadParametersFromRoute();
    })

    this.referentielInternalService.selectedSocieteId.subscribe(
      (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
    );

    this.apiService.societesByID.subscribe(
      (societesParId: SocietesParId) => this.societesParId = societesParId
    );
  }

  async loadArborescenceData(): Promise<void> {
    const dataSource$ = this.apiService.getArborescenceData();
    this.dataSource.data = await lastValueFrom(dataSource$);
  }

  async loadSocieteById(): Promise<void> {
    const societeById$ = this.apiService.getSocietesParId();
    this.societesParId = await lastValueFrom(societeById$);
    this.apiService.storeSocietesById(this.societesParId);
  }

  loadParametersFromRoute(): void {
    this.route.queryParams.subscribe(
      (urlParameters: Params) => {
        this.updateSocieteIdIfInUrlParameters(urlParameters);
        this.selectFamilleNameWithSocieteId(this.selectedSocieteId);
        // Expand the famille (node) with the selectedFamilleName
        this.expandFamilleWithName(this.selectedFamilleName);
        // Select the right societe
        this.addSelectedSocieteClass();
      })
  }

  updateSocieteIdIfInUrlParameters(UrlParameters: Params): void {
    if ("selectedSocieteId" in UrlParameters) {
      this.referentielInternalService.changeSelectedSocieteId(
        UrlParameters["selectedSocieteId"]
      );
    }
  }

  selectFamilleNameWithSocieteId(societeId: number): void {
    let selectedSocieteInformation = this.societesParId[societeId];
    if (selectedSocieteInformation && "famille" in selectedSocieteInformation) {
      this.selectedFamilleName = selectedSocieteInformation.famille
    }
  }

  expandFamilleWithName(familleName: string): void {
    const nodeToExpand: FlatArborescenceNode = this.treeControl.dataNodes.filter(
      node => node.name === familleName
    )[0];
    this.treeControl.expand(nodeToExpand);
  }

  hasChild = (_: number, node: FlatArborescenceNode) => node.expandable;

  ngOnInit(): void {}

  onClickSociete(event: MouseEvent): void {
    this.removeSelectedSocieteClassIfExists();
    let target: HTMLElement = event.target as HTMLElement;
    let clickedSocieteId: number = Number(target.parentElement?.id as string);
    // Set the value of selectedChild
    this.referentielInternalService.changeSelectedSocieteId(clickedSocieteId);
    this.updateUrl(this.selectedSocieteId);
  }

  removeSelectedSocieteClassIfExists(): void {
    const selectedSocieteButton: HTMLElement = document.getElementById(
      this.selectedSocieteId.toString()
    ) as HTMLElement;
    if (selectedSocieteButton !== null) {
      selectedSocieteButton.classList.remove('selectedSociete');
    }
  }

  addSelectedSocieteClass(): void {
    const selectedSocieteButton: HTMLElement = document.getElementById(
      this.selectedSocieteId.toString()
    ) as HTMLElement;
    // Handle the case where the selectedSocieteId entered in the URL doesn't
    // match with the existing societeIds
    if (selectedSocieteButton !== null) {
      selectedSocieteButton.classList.add('selectedSociete');
    }
  }

  updateUrl(selectedSocieteId: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        selectedSocieteId: selectedSocieteId
      },
      queryParamsHandling: 'merge',
      skipLocationChange: false,
    });
  }

}
