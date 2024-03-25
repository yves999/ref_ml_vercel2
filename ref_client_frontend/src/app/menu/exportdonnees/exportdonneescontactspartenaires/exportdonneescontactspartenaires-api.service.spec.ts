import { TestBed } from '@angular/core/testing';

import { ExportdonneescontactspartenairesApiService } from './exportdonneescontactspartenaires-api.service';

describe('ExportdonneescontactspartenairesApiService', () => {
  let service: ExportdonneescontactspartenairesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneescontactspartenairesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
