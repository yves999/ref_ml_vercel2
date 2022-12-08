import { TestBed } from '@angular/core/testing';

import { SyntheseServicesApiService } from './synthese-services-api.service';

describe('SyntheseServicesApiService', () => {
  let service: SyntheseServicesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SyntheseServicesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
