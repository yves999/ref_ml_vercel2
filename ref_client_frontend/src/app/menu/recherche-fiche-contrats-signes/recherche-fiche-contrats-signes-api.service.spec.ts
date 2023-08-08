import { TestBed } from '@angular/core/testing';

import { RechercheFicheContratsSignesApiService } from './recherche-fiche-contrats-signes-api.service';

describe('RechercheFicheContratsSignesApiService', () => {
  let service: RechercheFicheContratsSignesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFicheContratsSignesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
