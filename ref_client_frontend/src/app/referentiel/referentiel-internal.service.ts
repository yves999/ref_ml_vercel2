import { Injectable } from '@angular/core';
import { SocietesParId } from '@sharedModels/societe.models';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReferentielInternalService {

  private selectedSocieteIdSource = new BehaviorSubject<number>(Infinity);
  selectedSocieteId$ = this.selectedSocieteIdSource.asObservable();

  private societesByIdSource = new BehaviorSubject<SocietesParId>({});
  societesById$ = this.societesByIdSource.asObservable();

  constructor() { }

  changeSelectedSocieteId(newSelectedSocieteId: number): void {
    this.selectedSocieteIdSource.next(newSelectedSocieteId);
  }

  storeSocietesById(societesById: SocietesParId): void {
    this.societesByIdSource.next(societesById);
  }
}
