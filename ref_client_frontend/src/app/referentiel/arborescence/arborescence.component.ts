import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, OnInit } from '@angular/core';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { ApiResponse } from '@sharedModels/api.models';
import { Famille } from '@sharedModels/referentiel.models';
import { ReferentielApiService } from '../referentiel-api.service';

interface ArborescenceNode {
  name: string;
  children?: ArborescenceNode[]
}

interface FlatArborescenceNode {
  expandable: boolean;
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

  constructor(private apiService: ReferentielApiService) {

    this.apiService.getArborescenceData().subscribe(
      (result: ApiResponse<Famille[]>) => {
        this.dataSource.data = result.data;
    });
  }

  hasChild = (_: number, node: FlatArborescenceNode) => node.expandable;

  ngOnInit(): void {

  }


}
