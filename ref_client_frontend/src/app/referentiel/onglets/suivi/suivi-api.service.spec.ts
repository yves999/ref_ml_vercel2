import { TestBed } from '@angular/core/testing';

import { SuiviApiService } from './suivi-api.service';

describe('SuiviApiService', () => {
  let service: SuiviApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SuiviApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
