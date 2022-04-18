import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, OnInit } from '@angular/core';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { ApiResponse } from '@sharedModels/api.models';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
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

  selectedSocieteId = Infinity;
  societesParId: SocietesParId = {};

  constructor(
    private apiService: ReferentielApiService,
    private referentielInternalService: ReferentielInternalService,
  ) {
    this.apiService.getArborescenceData().subscribe(
      (result: ApiResponse<Famille[]>) => {
        this.dataSource.data = result.data;
      });

    this.referentielInternalService.selectedSocieteId
      .subscribe(selectedSocieteId => this.selectedSocieteId = selectedSocieteId);

  }

  hasChild = (_: number, node: FlatArborescenceNode) => node.expandable;

  ngOnInit(): void {}

  onClickSociete(event: MouseEvent): void {
    console.log('HERE');
    let target: HTMLElement = event.target as HTMLElement;
    let clickedSocieteId: number = Number(target.parentElement?.id as string);
    console.log('ClickedSocieteId', clickedSocieteId);
    // Set the value of selectedChild
    this.referentielInternalService.changeSelectedSocieteId(clickedSocieteId);
  }

}
