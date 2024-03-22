import { TestBed } from '@angular/core/testing';

import { ExportdonneesindicateurApiService } from './exportdonneesindicateur-api.service';

describe('ExportdonneesindicateurApiService', () => {
  let service: ExportdonneesindicateurApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportdonneesindicateurApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
