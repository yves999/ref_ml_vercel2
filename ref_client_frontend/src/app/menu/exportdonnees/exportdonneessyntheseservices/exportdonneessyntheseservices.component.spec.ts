import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportdonneessyntheseservicesComponent } from './exportdonneessyntheseservices.component';

describe('ExportdonneessyntheseservicesComponent', () => {
  let component: ExportdonneessyntheseservicesComponent;
  let fixture: ComponentFixture<ExportdonneessyntheseservicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportdonneessyntheseservicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportdonneessyntheseservicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
