import { TestBed } from '@angular/core/testing';

import { RechercheFicheSyntheseServicesApiService } from './recherche-fiche-synthese-services-api.service';

describe('RechercheFicheSyntheseServicesApiService', () => {
  let service: RechercheFicheSyntheseServicesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFicheSyntheseServicesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
