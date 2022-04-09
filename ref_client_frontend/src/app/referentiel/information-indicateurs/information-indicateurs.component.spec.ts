import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformationIndicateursComponent } from './information-indicateurs.component';

describe('InformationIndicateursComponent', () => {
  let component: InformationIndicateursComponent;
  let fixture: ComponentFixture<InformationIndicateursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InformationIndicateursComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InformationIndicateursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
