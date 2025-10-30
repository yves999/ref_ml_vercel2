import { TestBed } from '@angular/core/testing';

import { Exporthistogramme2ApiService} from './histogramme2-api.service';

describe('Histogramme2ApiService', () => {
  let service:  Exporthistogramme2ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject( Exporthistogramme2ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
