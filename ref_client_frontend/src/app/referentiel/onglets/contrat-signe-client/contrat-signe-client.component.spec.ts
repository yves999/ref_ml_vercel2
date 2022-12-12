import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContratSigneClientComponent } from './contrat-signe-client.component';

describe('ContratSigneClientComponent', () => {
  let component: ContratSigneClientComponent;
  let fixture: ComponentFixture<ContratSigneClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContratSigneClientComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContratSigneClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
