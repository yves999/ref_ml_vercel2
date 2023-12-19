import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Commentaire3Component } from './commentaire3.component';

describe('Commentaire3Component', () => {
  let component: Commentaire3Component;
  let fixture: ComponentFixture<Commentaire3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Commentaire3Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Commentaire3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
