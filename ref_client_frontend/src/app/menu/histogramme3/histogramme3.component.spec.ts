import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Histogramme3Component } from './histogramme3.component';

describe('Histogramme3Component', () => {
  let component: Histogramme3Component;
  let fixture: ComponentFixture<Histogramme3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Histogramme3Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Histogramme3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
