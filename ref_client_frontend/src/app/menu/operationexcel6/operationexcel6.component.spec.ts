import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Operationexcel6Component } from './operationexcel6.component';

describe('Operationexcel6Component', () => {
  let component: Operationexcel6Component;
  let fixture: ComponentFixture<Operationexcel6Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Operationexcel6Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Operationexcel6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
