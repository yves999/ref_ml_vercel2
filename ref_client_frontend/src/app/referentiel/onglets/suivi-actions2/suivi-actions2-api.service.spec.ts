import { TestBed } from '@angular/core/testing';

import { SuiviActions2ApiService } from './suivi-actions2-api.service';

describe('SuiviActions2ApiService', () => {
  let service: SuiviActions2ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SuiviActions2ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
