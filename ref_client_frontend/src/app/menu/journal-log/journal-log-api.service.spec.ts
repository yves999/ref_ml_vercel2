import { TestBed } from '@angular/core/testing';

import { JournalLogApiService } from './journal-log-api.service';

describe('JournalLogApiService', () => {
  let service: JournalLogApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JournalLogApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
