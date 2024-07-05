import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Operationexcel5Component } from './operationexcel5.component';

describe('Operationexcel5Component', () => {
  let component: Operationexcel5Component;
  let fixture: ComponentFixture<Operationexcel5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Operationexcel5Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Operationexcel5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
