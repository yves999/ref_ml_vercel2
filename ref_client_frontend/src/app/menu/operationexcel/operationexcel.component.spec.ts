import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperationexcelComponent } from './operationexcel.component';

describe('OperationsexcelComponent', () => {
  let component: OperationexcelComponent;
  let fixture: ComponentFixture<OperationexcelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OperationexcelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OperationexcelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
