import { TestBed } from '@angular/core/testing';

import { GestionUtilisateursApiService } from './gestion-utilisateurs-api.service';

describe('GestionUtilisateursApiService', () => {
  let service: GestionUtilisateursApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestionUtilisateursApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
