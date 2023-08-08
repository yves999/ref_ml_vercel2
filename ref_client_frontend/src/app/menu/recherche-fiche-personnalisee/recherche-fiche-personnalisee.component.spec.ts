import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFichePersonnaliseeComponent } from './recherche-fiche-personnalisee.component';

describe('RechercheFichePersonnaliseeComponent', () => {
  let component: RechercheFichePersonnaliseeComponent;
  let fixture: ComponentFixture<RechercheFichePersonnaliseeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFichePersonnaliseeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFichePersonnaliseeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
