import { TestBed } from '@angular/core/testing';

import { Histogramme3ApiService } from './histogramme3-api.service';

describe('Histogramme3ApiService', () => {
  let service: Histogramme3ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Histogramme3ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
