import { TestBed } from '@angular/core/testing';

import { CommentaireApiService } from './commentaire-api.service';

describe('CommentaireApiService', () => {
  let service: CommentaireApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommentaireApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
