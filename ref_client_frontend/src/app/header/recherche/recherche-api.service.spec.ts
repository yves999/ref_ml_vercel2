import { TestBed } from '@angular/core/testing';

import { RechercheApiService } from './recherche-api.service';

describe('RechercheApiService', () => {
  let service: RechercheApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
