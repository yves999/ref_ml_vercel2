import { TestBed } from '@angular/core/testing';

import { IdentificationApiService } from './identification-api.service';

describe('IdentificationApiService', () => {
  let service: IdentificationApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IdentificationApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
