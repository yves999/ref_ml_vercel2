import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclarerContratsComponent } from './declarer-contrats.component';

describe('DeclarerContratsComponent', () => {
  let component: DeclarerContratsComponent;
  let fixture: ComponentFixture<DeclarerContratsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeclarerContratsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeclarerContratsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
