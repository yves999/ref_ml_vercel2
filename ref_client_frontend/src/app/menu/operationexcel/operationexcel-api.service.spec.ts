import { TestBed } from '@angular/core/testing';

import { operationexcelApiService } from './operationexcel-api.service';

describe('operationexcelApiService', () => {
  let service: operationexcelApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(operationexcelApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
