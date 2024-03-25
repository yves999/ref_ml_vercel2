import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneescontactspartenairesComponent } from './exportdonneescontactspartenaires.component';

describe('ExportdonneescontactspartenairesComponent', () => {
  let component: ExportdonneescontactspartenairesComponent;
  let fixture: ComponentFixture<ExportdonneescontactspartenairesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneescontactspartenairesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneescontactspartenairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
