import { TestBed } from '@angular/core/testing';

import { PartenairesApiService } from './partenaires-api.service';

describe('PartenairesApiService', () => {
  let service: PartenairesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PartenairesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
