import { TestBed } from '@angular/core/testing';

import { RechercheFichePartenaireApiService } from './recherche-fiche-partenaire-api.service';

describe('RechercheFichePartenaireApiService', () => {
  let service: RechercheFichePartenaireApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFichePartenaireApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
