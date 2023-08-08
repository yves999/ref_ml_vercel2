import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFicheContactsDsiDgComponent } from './recherche-fiche-contacts-dsi-dg.component';

describe('RechercheFicheContactsDsiDgComponent', () => {
  let component: RechercheFicheContactsDsiDgComponent;
  let fixture: ComponentFixture<RechercheFicheContactsDsiDgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFicheContactsDsiDgComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFicheContactsDsiDgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
