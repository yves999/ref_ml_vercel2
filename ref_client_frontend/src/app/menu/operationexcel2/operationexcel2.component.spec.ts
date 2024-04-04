import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Operationexcel2Component } from './operationexcel2.component';

describe('Operationsexcel2Component', () => {
  let component: Operationexcel2Component;
  let fixture: ComponentFixture<Operationexcel2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Operationexcel2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Operationexcel2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
