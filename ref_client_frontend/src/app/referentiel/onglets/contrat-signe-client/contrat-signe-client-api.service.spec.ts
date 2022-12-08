import { TestBed } from '@angular/core/testing';

import { ContratSigneClientApiService } from './contrat-signe-client-api.service';

describe('ContratSigneClientApiService', () => {
  let service: ContratSigneClientApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContratSigneClientApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
