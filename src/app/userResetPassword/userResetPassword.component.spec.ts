import { ComponentFixture, TestBed } from '@angular/core/testing';

import { userResetPasswordComponent } from './userResetPassword.component';

describe('userResetPasswordComponent', () => {
  let component: userResetPasswordComponent;
  let fixture: ComponentFixture<userResetPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ userResetPasswordComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(userResetPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
