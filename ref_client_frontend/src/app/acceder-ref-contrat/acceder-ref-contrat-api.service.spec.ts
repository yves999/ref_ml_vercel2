import { TestBed } from '@angular/core/testing';

import { AccederRefContratApiService } from './acceder-ref-contrat-api.service';

describe('AccederRefContratApiService', () => {
  let service: AccederRefContratApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccederRefContratApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
