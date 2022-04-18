import { Injectable } from '@angular/core';
import { SocietesParId } from '@sharedModels/societe.models';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReferentielInternalService {

  private selectedSocieteIdSource = new BehaviorSubject<number>(Infinity);
  selectedSocieteId = this.selectedSocieteIdSource.asObservable();

  constructor() { }

  changeSelectedSocieteId(newSelectedSocieteId: number): void {
    this.selectedSocieteIdSource.next(newSelectedSocieteId);
  }
}
