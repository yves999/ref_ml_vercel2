import { TestBed } from '@angular/core/testing';

import { Commentaire3ApiService } from './commentaire3-api.service';

describe('Commentaire3ApiService', () => {
  let service: Commentaire3ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Commentaire3ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
