import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFicheSyntheseServicesComponent } from './recherche-fiche-synthese-services.component';

describe('RechercheFicheSyntheseServicesComponent', () => {
  let component: RechercheFicheSyntheseServicesComponent;
  let fixture: ComponentFixture<RechercheFicheSyntheseServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFicheSyntheseServicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFicheSyntheseServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
