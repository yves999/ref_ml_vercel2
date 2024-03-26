import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneessuiviComponent } from './exportdonneessuivi.component';

describe('ExportdonneessuiviComponent', () => {
  let component: ExportdonneessuiviComponent;
  let fixture: ComponentFixture<ExportdonneessuiviComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneessuiviComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneessuiviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
