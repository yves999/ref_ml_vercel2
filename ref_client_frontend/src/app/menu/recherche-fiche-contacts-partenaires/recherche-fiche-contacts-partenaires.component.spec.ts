import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercheFicheContactsPartenairesComponent } from './recherche-fiche-contacts-partenaires.component';

describe('RechercheFicheContactsPartenairesComponent', () => {
  let component: RechercheFicheContactsPartenairesComponent;
  let fixture: ComponentFixture<RechercheFicheContactsPartenairesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RechercheFicheContactsPartenairesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RechercheFicheContactsPartenairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
