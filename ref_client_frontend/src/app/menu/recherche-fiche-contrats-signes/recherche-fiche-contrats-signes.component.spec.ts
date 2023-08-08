import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFicheContratsSignesComponent } from './recherche-fiche-contrats-signes.component';

describe('RechercheFicheContratsSignesComponent', () => {
  let component: RechercheFicheContratsSignesComponent;
  let fixture: ComponentFixture<RechercheFicheContratsSignesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFicheContratsSignesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFicheContratsSignesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
