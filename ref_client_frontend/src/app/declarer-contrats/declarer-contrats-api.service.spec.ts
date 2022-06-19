import { TestBed } from '@angular/core/testing';

import { DeclarerContratsApiService } from './declarer-contrats-api.service';

describe('DeclarerContratsApiService', () => {
  let service: DeclarerContratsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeclarerContratsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
