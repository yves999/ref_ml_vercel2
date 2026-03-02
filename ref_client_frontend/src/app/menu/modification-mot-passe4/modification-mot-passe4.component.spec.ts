import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificationMotPasse4Component } from './modification-mot-passe4.component';

describe('ModificationMotPasse4Component', () => {
  let component: ModificationMotPasse4Component;
  let fixture: ComponentFixture<ModificationMotPasse4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModificationMotPasse4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModificationMotPasse4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
