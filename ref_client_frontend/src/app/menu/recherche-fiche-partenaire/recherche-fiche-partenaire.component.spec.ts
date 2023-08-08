import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFichePartenaireComponent } from './recherche-fiche-partenaire.component';

describe('RechercheFichePartenaireComponent', () => {
  let component: RechercheFichePartenaireComponent;
  let fixture: ComponentFixture<RechercheFichePartenaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFichePartenaireComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFichePartenaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
