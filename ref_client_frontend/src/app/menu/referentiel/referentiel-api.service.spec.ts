import { TestBed } from '@angular/core/testing';

import { ReferentielApiService } from './referentiel-api.service';

describe('ReferentielApiService', () => {
  let service: ReferentielApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReferentielApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
