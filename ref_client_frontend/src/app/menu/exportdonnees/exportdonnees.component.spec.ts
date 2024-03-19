import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneesComponent } from './exportdonnees.component';

describe('ExportdonneesComponent', () => {
  let component: ExportdonneesComponent;
  let fixture: ComponentFixture<ExportdonneesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
