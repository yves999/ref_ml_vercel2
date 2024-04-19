import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Operationexcel4Component } from './operationexcel4.component';

describe('Operationexcel4Component', () => {
  let component: Operationexcel4Component;
  let fixture: ComponentFixture<Operationexcel4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Operationexcel4Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Operationexcel4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
