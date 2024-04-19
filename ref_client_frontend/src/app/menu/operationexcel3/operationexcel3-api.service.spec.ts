import { TestBed } from '@angular/core/testing';

import { operationexcel3ApiService } from './operationexcel3-api.service';

describe('Operationexcel3ApiService', () => {
  let service: operationexcel3ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(operationexcel3ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
