import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Commentaire2Component } from './commentaire2.component';

describe('Commentaire2Component', () => {
  let component: Commentaire2Component;
  let fixture: ComponentFixture<Commentaire2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Commentaire2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Commentaire2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
