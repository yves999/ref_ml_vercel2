import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Operationexcel3Component } from './operationexcel3.component';

describe('Operationexcel3Component', () => {
  let component: Operationexcel3Component;
  let fixture: ComponentFixture<Operationexcel3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Operationexcel3Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Operationexcel3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
