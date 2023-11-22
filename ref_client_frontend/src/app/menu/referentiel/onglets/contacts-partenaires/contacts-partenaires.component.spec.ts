import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactsPartenairesComponent } from './contacts-partenaires.component';


describe('ContactsPartenairesComponent', () => {
  let component: ContactsPartenairesComponent;
  let fixture: ComponentFixture<ContactsPartenairesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactsPartenairesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactsPartenairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
