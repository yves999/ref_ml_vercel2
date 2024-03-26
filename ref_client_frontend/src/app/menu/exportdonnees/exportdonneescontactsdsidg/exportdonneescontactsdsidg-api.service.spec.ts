import { TestBed } from '@angular/core/testing';

import { ExportdonneescontactsdsidgApiService } from './exportdonneescontactsdsidg-api.service';

describe('ExportdonneescontactsdsidgApiService', () => {
  let service: ExportdonneescontactsdsidgApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneescontactsdsidgApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
