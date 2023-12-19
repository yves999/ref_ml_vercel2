import { TestBed } from '@angular/core/testing';

import { Commentaire2ApiService } from './commentaire2-api.service';

describe('Commentaire2ApiService', () => {
  let service: Commentaire2ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Commentaire2ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
