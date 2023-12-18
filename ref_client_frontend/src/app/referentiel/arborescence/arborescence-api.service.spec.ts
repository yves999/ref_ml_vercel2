import { TestBed } from '@angular/core/testing';

import { ArborescenceApiService } from './arborescence-api.service';

describe('ArborescenceApiService', () => {
  let service: ArborescenceApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArborescenceApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
