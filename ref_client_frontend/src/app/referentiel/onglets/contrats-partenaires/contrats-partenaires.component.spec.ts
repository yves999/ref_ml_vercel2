import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContratsPartenairesComponent } from './contrats-partenaires.component';

describe('ContratsPartenairesComponent', () => {
  let component: ContratsPartenairesComponent;
  let fixture: ComponentFixture<ContratsPartenairesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContratsPartenairesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContratsPartenairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
