import { TestBed } from '@angular/core/testing';

import { SuiviActionsApiService } from './suivi-actions-api.service';

describe('SuiviActionsApiService', () => {
  let service: SuiviActionsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SuiviActionsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
