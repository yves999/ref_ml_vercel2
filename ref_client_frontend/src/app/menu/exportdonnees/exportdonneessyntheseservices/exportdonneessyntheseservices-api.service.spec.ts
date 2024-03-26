import { TestBed } from '@angular/core/testing';

import { ExportdonneessyntheseservicesApiService } from './exportdonneessyntheseservices-api.service';

describe('ExportdonneessyntheseservicesApiService', () => {
  let service: ExportdonneessyntheseservicesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneessyntheseservicesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
