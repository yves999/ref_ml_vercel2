import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneescontratComponent } from './exportdonneescontrat.component';

describe('ExportdonneescontratComponent', () => {
  let component: ExportdonneescontratComponent;
  let fixture: ComponentFixture<ExportdonneescontratComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneescontratComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneescontratComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
