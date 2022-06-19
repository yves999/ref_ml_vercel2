import { TestBed } from '@angular/core/testing';

import { GererActivitesApiService } from './gerer-activites-api.service';

describe('GererActivitesApiService', () => {
  let service: GererActivitesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GererActivitesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
