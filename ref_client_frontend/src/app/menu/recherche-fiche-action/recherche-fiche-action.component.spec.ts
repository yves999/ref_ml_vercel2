import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFicheActionComponent } from './recherche-fiche-action.component';

describe('RechercheFicheActionComponent', () => {
  let component: RechercheFicheActionComponent;
  let fixture: ComponentFixture<RechercheFicheActionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFicheActionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFicheActionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
