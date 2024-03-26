import { TestBed } from '@angular/core/testing';

import { ExportdonneessuiviApiService } from './exportdonneessuivi-api.service';

describe('ExportdonneessuiviApiService', () => {
  let service: ExportdonneessuiviApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneessuiviApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
