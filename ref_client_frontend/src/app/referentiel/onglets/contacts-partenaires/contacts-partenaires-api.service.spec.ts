import { TestBed } from '@angular/core/testing';

import { ContactsPartenairesApiService } from './contacts-partenaires-api.service';

describe('ContactsPartenairesApiService', () => {
  let service: ContactsPartenairesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactsPartenairesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
