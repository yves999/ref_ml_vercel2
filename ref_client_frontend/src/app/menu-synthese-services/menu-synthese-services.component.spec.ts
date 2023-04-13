import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuSyntheseServicesComponent } from './menu-synthese-services.component';

describe('MenuSyntheseServicesComponent', () => {
  let component: MenuSyntheseServicesComponent;
  let fixture: ComponentFixture<MenuSyntheseServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuSyntheseServicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuSyntheseServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
