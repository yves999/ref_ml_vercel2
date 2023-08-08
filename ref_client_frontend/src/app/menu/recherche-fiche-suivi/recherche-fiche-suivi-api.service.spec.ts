import { TestBed } from '@angular/core/testing';

import { RechercheFicheSuiviApiService } from './recherche-fiche-suivi-api.service';

describe('RechercheFicheSuiviApiService', () => {
  let service: RechercheFicheSuiviApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFicheSuiviApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
