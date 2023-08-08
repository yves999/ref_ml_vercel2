import { TestBed } from '@angular/core/testing';

import { RechercheFicheContactsPartenairesApiService } from './recherche-fiche-contacts-partenaires-api.service';

describe('RechercheFicheContactsPartenairesApiService', () => {
  let service: RechercheFicheContactsPartenairesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFicheContactsPartenairesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
