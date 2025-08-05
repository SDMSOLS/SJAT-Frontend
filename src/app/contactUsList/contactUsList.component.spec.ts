import { ComponentFixture, TestBed } from '@angular/core/testing';

import { contactUsListComponent } from './contactUsList.component';

describe('contactUsListComponent', () => {
  let component: contactUsListComponent;
  let fixture: ComponentFixture<contactUsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ contactUsListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(contactUsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
