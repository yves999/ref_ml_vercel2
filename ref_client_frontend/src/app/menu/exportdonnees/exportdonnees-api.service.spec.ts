import { TestBed } from '@angular/core/testing';

import { ExportdonneesApiService } from './exportdonnees-api.service';

describe('ExportdonneesApiService', () => {
  let service: ExportdonneesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
