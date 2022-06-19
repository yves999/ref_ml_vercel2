import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GererActivitesComponent } from './gerer-activites.component';

describe('GererActivitesComponent', () => {
  let component: GererActivitesComponent;
  let fixture: ComponentFixture<GererActivitesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GererActivitesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GererActivitesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
