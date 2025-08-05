import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgoService } from '../ngo.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup | any;
  forgotForm: FormGroup | any;
  @ViewChild('password') password: ElementRef | any;
  showPassword: boolean = false;
  public loginBox = true;
  public forgotPwdBox = false;
  constructor(private httpService: NgoService, private fb: FormBuilder, private router: Router, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/)
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20)
      ]),

    });
    this.forgotForm = new FormGroup({
      email: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9.!#$%&’+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)$/)
      ]),
    });
  }
  showHidePassword() {
    var pwdInput = this.password.nativeElement;
    if (pwdInput.value.length > 0) {

      this.showPassword ? pwdInput.type = "password" : pwdInput.type = "text";
      this.showPassword = !this.showPassword;
    }

  }
  forgotPassword() {
    this.loginBox = false;
    this.forgotPwdBox = true;
  }

  signIns() {
    this.loginBox = true;
    this.forgotPwdBox = false;
  }
  signIn() {
    if (this.loginForm.valid) {
      var reqOb = {
        "email": this.loginForm.value.email,
        "password": this.loginForm.value.password
      }
      this.httpService.userLogin(reqOb).subscribe(res => {
        if (res.responseCode == 200) {
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
          localStorage.setItem('role', res.result.userData.role.role);//rider
          localStorage.setItem('userId', res.result.userData.userId);
          localStorage.setItem('userEmail', res.result.userData.email);
          localStorage.setItem('userPassword', res.result.userData.password);
          localStorage.setItem('userName', res.result.userData.name);
          localStorage.setItem('userMobileNumber', res.result.userData.mobileNumber);
          localStorage.setItem('logout', '1');
          if (res.result.userData.role.role == '9') {
            this.router.navigate(['/ourWork']);

          } else if (res.result.userData.role.role == '1') {
            this.router.navigate(['/EmployeeDetails']);

          }

          // localStorage.setItem('role', '3');//rider
          // localStorage.setItem('logout', '1');
          // this.interval = setInterval(() => {
          //   this.router.navigate(['/foodHome']);
          //   window.location.reload()
          // },500)



        }
      }, (err) => {
        this.toastr.error('', err.error.responseMessage,
          { timeOut: 5000, progressBar: true });
      })
    }
  }
  onForgot() {
    if (this.forgotForm.invalid) {
      return;
    } else {
      var reqOb = {
        email: this.forgotForm.value.email
      }
      this.httpService.userForgotPass(reqOb).subscribe((res) => {
        if (res.responseCode === 200) {
          localStorage.setItem("email", this.forgotForm.value.email)
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })


          this.router.navigate(["/riderOtpVerification"]);
        }
      }, (err) => {
        this.toastr.error('', err.error.responseMessage,
          { timeOut: 5000, progressBar: true })
      })
    }
  }
}
