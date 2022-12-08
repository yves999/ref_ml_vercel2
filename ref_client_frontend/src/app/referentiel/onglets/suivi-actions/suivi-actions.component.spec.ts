import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuiviActionsComponent } from './suivi-actions.component';

describe('SuiviActionsComponent', () => {
  let component: SuiviActionsComponent;
  let fixture: ComponentFixture<SuiviActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuiviActionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuiviActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
