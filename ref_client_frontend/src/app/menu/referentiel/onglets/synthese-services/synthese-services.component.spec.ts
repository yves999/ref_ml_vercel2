import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SyntheseServicesComponent } from './synthese-services.component';

describe('SyntheseServicesComponent', () => {
  let component: SyntheseServicesComponent;
  let fixture: ComponentFixture<SyntheseServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SyntheseServicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SyntheseServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
