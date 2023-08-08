import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFicheSuiviComponent } from './recherche-fiche-suivi.component';

describe('RechercheFicheSuiviComponent', () => {
  let component: RechercheFicheSuiviComponent;
  let fixture: ComponentFixture<RechercheFicheSuiviComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFicheSuiviComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFicheSuiviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
