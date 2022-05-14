import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SocieteInfos } from '@sharedModels/societe.models';
import { BehaviorSubject, combineLatest, map, Observable, shareReplay } from 'rxjs';
import { ReferentielApiService } from './referentiel-api.service';

@Injectable({
  providedIn: 'root'
})
export class ReferentielInternalService {

  private selectedSocieteIdSource = new BehaviorSubject<number>(1);
  selectedSocieteId$ = this.selectedSocieteIdSource.asObservable();

  selectedSocieteInfo$: Observable<SocieteInfos>;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;

  constructor(
    private route: ActivatedRoute,
    private referentielApiService: ReferentielApiService,
  ) {

    this.selectedSocieteInfo$ = combineLatest([
      this.route.queryParams,
      this.referentielApiService.getSocietesParId().pipe(shareReplay()),
      this.selectedSocieteId$,
    ]).pipe(
      // TODO: Add type
      map(([_, societesById, selectedSocieteId]): SocieteInfos =>
        societesById[selectedSocieteId]),
    );

    this.selectedSocieteName$ = this.selectedSocieteInfo$.pipe(
      map(
        (selectedSocieteInfo: SocieteInfos): string =>
          selectedSocieteInfo['name']
      )
    );

    this.selectedFamilleName$ = this.selectedSocieteInfo$.pipe(
      map(
        (selectedSocieteInfo: SocieteInfos): string =>
          selectedSocieteInfo['famille']
      )
    );
  }


  changeSelectedSocieteId(newSelectedSocieteId: number): void {
    this.selectedSocieteIdSource.next(newSelectedSocieteId);
  }

  getSelectedSocieteId(): number {
    return this.selectedSocieteIdSource.getValue();
  }
}
