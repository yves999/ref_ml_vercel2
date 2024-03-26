import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneescontactsdsidgComponent } from './exportdonneescontactsdsidg.component';

describe('ExportdonneescontactsdsidgComponent', () => {
  let component: ExportdonneescontactsdsidgComponent;
  let fixture: ComponentFixture<ExportdonneescontactsdsidgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneescontactsdsidgComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneescontactsdsidgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
