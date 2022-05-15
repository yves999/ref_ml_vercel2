import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactsDsiDgComponent } from './contacts-dsi-dg.component';

describe('ContactsDsiDgComponent', () => {
  let component: ContactsDsiDgComponent;
  let fixture: ComponentFixture<ContactsDsiDgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactsDsiDgComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactsDsiDgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
