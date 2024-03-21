import { TestBed } from '@angular/core/testing';

import { ExportdonneescontratApiService } from './exportdonneescontrat-api.service';

describe('ExportdonneescontratApiService', () => {
  let service: ExportdonneescontratApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneescontratApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
