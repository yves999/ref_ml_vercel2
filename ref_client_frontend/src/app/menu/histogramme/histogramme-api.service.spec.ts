import { TestBed } from '@angular/core/testing';

import { HistogrammeApiService } from './histogramme-api.service';

describe('HistogrammeApiService', () => {
  let service: HistogrammeApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistogrammeApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});



