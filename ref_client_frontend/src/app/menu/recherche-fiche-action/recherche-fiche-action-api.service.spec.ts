import { TestBed } from '@angular/core/testing';

import { RechercheFicheSuiviApiService } from './recherche-fiche-action-api.service';

describe('RechercheFicheActionApiService', () => {
  let service: RechercheFicheSuiviApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFicheSuiviApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
