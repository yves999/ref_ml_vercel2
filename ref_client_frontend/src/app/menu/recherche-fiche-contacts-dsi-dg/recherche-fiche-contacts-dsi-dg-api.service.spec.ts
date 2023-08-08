import { TestBed } from '@angular/core/testing';

import { RechercheFicheContactsDsiDgApiService } from './recherche-fiche-contacts-dsi-dg-api.service';

describe('RechercheFicheContactsDsiDgApiService', () => {
  let service: RechercheFicheContactsDsiDgApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFicheContactsDsiDgApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
