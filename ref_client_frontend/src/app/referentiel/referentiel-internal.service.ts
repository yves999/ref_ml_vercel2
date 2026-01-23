import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SocieteInfos } from '@sharedModels/societe.models';
import { BehaviorSubject, combineLatest, map, Observable, shareReplay } from 'rxjs';
import { ReferentielApiService } from './referentiel-api.service';

@Injectable({
  providedIn: 'root'
})

export class ReferentielInternalService {

  
   editPositionArbo: number | undefined;

  //  I: number = 1 ;

  //  parseInt(localStorage.getItem('curID')!, 10);
   
  //  editPositionArbo = parseInt(localStorage.getItem('positionArbo')!,10); 

    // console.log ('editPositionArb: ', editPositionArbo);

    // this.editPositionArbo = parseInt(localStorage.getItem('positionArbo')!,10); 

  //  console.log ('editPositionArb2: ', this.editPositionArbo);



 // private selectedSocieteIdSource = new BehaviorSubject<number>(1);

  // private selectedSocieteIdSource = new BehaviorSubject<number>(parseInt(localStorage.getItem('positionArbo')!,10));

  // private selectedSocieteIdSource = new BehaviorSubject<number>((parseInt(localStorage.getItem('positionArbo')!,10)=== 0)? 1 : parseInt(localStorage.getItem('positionArbo')!,10));


  // private selectedSocieteIdSource = new BehaviorSubject<number>((parseInt(localStorage.getItem('positionArbo')!,10)=== 0)? 1 : parseInt(localStorage.getItem('positionArbo')!,10));


  // private selectedSocieteIdSource = new BehaviorSubject<number>((parseInt(localStorage.getItem('positionArbo')!,10)=== 0) || (parseInt(localStorage.getItem('positionArbo')!,10)=== NaN)? 1 : parseInt(localStorage.getItem('positionArbo')!,10));


  // private selectedSocieteIdSource = new BehaviorSubject<number>(editPositionArbo);

  // private selectedSocieteIdSource = new BehaviorSubject<number>(((localStorage.getItem('positionArbo') === '0') || (localStorage.getItem('positionArbo') === ''))? 1 : parseInt(localStorage.getItem('positionArbo')!,10));

  // private selectedSocieteIdSource = new BehaviorSubject<number>(((localStorage.getItem('positionArbo') === '0') || (localStorage.getItem('positionArbo') === '') || (localStorage.getItem('positionArbo')) === null)? 1 : parseInt(localStorage.getItem('positionArbo')!,10));

  private selectedSocieteIdSource = new BehaviorSubject<number>(((localStorage.getItem('positionArbo') === '0') || (localStorage.getItem('positionArbo') === '') || (localStorage.getItem('positionArbo')) === null || (localStorage.getItem('positionArbo')) === undefined)? 1 : parseInt(localStorage.getItem('positionArbo')!,10));

  

  selectedSocieteId$ = this.selectedSocieteIdSource.asObservable();


  selectedSocieteInfo$:     Observable<SocieteInfos>;
  selectedSocieteName$:     Observable<string>;
  selectedFamilleName$:     Observable<string>;
  selectedDateActuEdit$:    Observable<string>;
  selectedMessageActuEdit$: Observable<string>;

  




  // console.log ('editPositionArb2: ', this.editPositionArbo);


  constructor(

    // console.log ('editPositionArb2: ', this.editPositionArbo);

    private route: ActivatedRoute,
    private referentielApiService: ReferentielApiService,
  ) {

    this.selectedSocieteInfo$ = combineLatest([
      this.route.queryParams,
      this.referentielApiService.getSocietesParId(),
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



     this.selectedMessageActuEdit$ = this.selectedSocieteInfo$.pipe(
        map(
         (selectedSocieteInfo: SocieteInfos): string =>
            selectedSocieteInfo['messageActuEdit']
        )
     );

    this.selectedMessageActuEdit$ = this.selectedSocieteInfo$.pipe(
      map(
        (selectedSocieteInfo: SocieteInfos): string =>
          selectedSocieteInfo['messageActuEdit']
      )
    );

    this.selectedDateActuEdit$ = this.selectedSocieteInfo$.pipe(
      map(
        (selectedSocieteInfo: SocieteInfos): string =>
          selectedSocieteInfo['dateActuEdit']
      )
    );




    // location.reload()

      // window.location.reload()
   
     

  }
 
  

  
  

  changeSelectedSocieteId(newSelectedSocieteId: number): void {
    this.selectedSocieteIdSource.next(newSelectedSocieteId);
    console.log ('id: ',newSelectedSocieteId)
    
  }

  getSelectedSocieteId(): number {
    return this.selectedSocieteIdSource.getValue();
    
  }

  
  
}
// console.log ('a2: ', parseInt(localStorage.getItem('positionArbo')!,10));


// console.log ('a: ', localStorage.getItem('positionArbo'));