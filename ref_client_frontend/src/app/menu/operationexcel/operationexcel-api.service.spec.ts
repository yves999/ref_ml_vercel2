import { TestBed } from '@angular/core/testing';

import { OperationsexcelApiService } from './operationexcel-api.service';

describe('OperationsexcelApiService', () => {
  let service: OperationsexcelApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OperationsexcelApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
