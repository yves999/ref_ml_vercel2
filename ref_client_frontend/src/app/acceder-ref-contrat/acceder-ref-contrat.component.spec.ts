import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccederRefContratComponent } from './acceder-ref-contrat.component';

describe('AccederRefContratComponent', () => {
  let component: AccederRefContratComponent;
  let fixture: ComponentFixture<AccederRefContratComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccederRefContratComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccederRefContratComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
