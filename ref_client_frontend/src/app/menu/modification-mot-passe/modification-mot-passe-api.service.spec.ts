import { TestBed } from '@angular/core/testing';

import { ModificationMotPasseApiService } from './modification-mot-passe-api.service';

describe('ModificationMotPasseApiService', () => {
  let service: ModificationMotPasseApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModificationMotPasseApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
