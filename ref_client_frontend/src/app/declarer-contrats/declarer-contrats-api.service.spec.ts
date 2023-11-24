import { TestBed } from '@angular/core/testing';

import { declarerContratsApiService } from './declarer-contrats-api.service';

describe('DeclarerContratsApiService', () => {
  let service: declarerContratsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(declarerContratsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
