import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificationMotPasseComponent } from './modification-mot-passe.component';

describe('ModificationMotPasseComponent', () => {
  let component: ModificationMotPasseComponent;
  let fixture: ComponentFixture<ModificationMotPasseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModificationMotPasseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModificationMotPasseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
