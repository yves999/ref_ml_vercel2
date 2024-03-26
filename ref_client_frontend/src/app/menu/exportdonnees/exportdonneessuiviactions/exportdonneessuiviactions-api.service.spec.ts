import { TestBed } from '@angular/core/testing';

import { ExportdonneessuiviactionsApiService } from './exportdonneessuiviactions-api.service';

describe('ExportdonneessuiviactionsApiService', () => {
  let service: ExportdonneessuiviactionsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneessuiviactionsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
