import { ComponentFixture, TestBed } from '@angular/core/testing';

import { userOtpVerificationComponent } from './userOtpVerification.component';

describe('userOtpVerificationComponent', () => {
  let component: userOtpVerificationComponent;
  let fixture: ComponentFixture<userOtpVerificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ userOtpVerificationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(userOtpVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
