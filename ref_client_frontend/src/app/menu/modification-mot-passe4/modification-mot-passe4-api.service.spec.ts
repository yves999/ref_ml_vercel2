import { TestBed } from '@angular/core/testing';

import { ModificationMotPasse4ApiService } from './modification-mot-passe4-api.service';

describe('ModificationMotPasse4ApiService', () => {
  let service: ModificationMotPasse4ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModificationMotPasse4ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
