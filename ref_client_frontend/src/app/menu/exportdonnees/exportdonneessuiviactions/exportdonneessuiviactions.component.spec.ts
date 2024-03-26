import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneessuiviactionsComponent } from './exportdonneessuiviactions.component';

describe('ExportdonneessuiviactionsComponent', () => {
  let component: ExportdonneessuiviactionsComponent;
  let fixture: ComponentFixture<ExportdonneessuiviactionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneessuiviactionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneessuiviactionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
