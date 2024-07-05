import { TestBed } from '@angular/core/testing';

import { Operationexcel5ApiService } from './operationexcel5-api.service';

describe('Operationexcel5ApiService', () => {
  let service: Operationexcel5ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Operationexcel5ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
