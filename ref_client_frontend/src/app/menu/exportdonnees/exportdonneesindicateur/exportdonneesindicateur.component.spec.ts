import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneesindicateurComponent } from './exportdonneesindicateur.component';

describe('ExportdonneesindicateurComponent', () => {
  let component: ExportdonneesindicateurComponent;
  let fixture: ComponentFixture<ExportdonneesindicateurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneesindicateurComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneesindicateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
