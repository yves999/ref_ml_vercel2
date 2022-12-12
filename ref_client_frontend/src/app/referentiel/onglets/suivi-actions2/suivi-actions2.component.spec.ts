import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuiviActions2Component } from './suivi-actions2.component';

describe('SuiviActions2Component', () => {
  let component: SuiviActions2Component;
  let fixture: ComponentFixture<SuiviActions2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuiviActions2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuiviActions2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
