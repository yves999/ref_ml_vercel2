import { TestBed } from '@angular/core/testing';

import { ReferentielInternalService } from './referentiel-internal.service';

describe('ReferentielInternalService', () => {
  let service: ReferentielInternalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReferentielInternalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});




