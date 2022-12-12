import { TestBed } from '@angular/core/testing';

import { ContactsDsiDgApiService } from './contacts-dsi-dg-api.service';

describe('ContactsDsiDgApiService', () => {
  let service: ContactsDsiDgApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactsDsiDgApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
