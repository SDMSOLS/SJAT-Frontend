import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from '../ngo.service';

@Component({
  selector: 'app-userResetPassword',
  templateUrl: './userResetPassword.component.html',
  styleUrls: ['./userResetPassword.component.scss']
})
export class userResetPasswordComponent implements OnInit {
  resetForm: FormGroup | any;
  loading:boolean | any;
  response:any = [];
  newHide = true;
  confHide=true;
  @ViewChild('password') password: ElementRef | any;
  @ViewChild('passwords') passwords: ElementRef | any;
  showPassword: boolean = false;
  showPasswords: boolean = false;
  constructor(private formBuilder: FormBuilder,
    private router: Router,
    private changePassword: NgoService,
    private toastr: ToastrService) { }

  ngOnInit(): void {
    this.resetForm = this.formBuilder.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
  });
  }
  get resetForms() { return this.resetForm.controls; }

  onSubmit() {
      if (!this.resetForm.invalid) {
        this.loading=true;
        var getEmail = localStorage.getItem("email")
          let changePass = this.resetForm.value
          let reqOb={
            "email":getEmail,
            "newPassword":this.resetForm.value.newPassword,
            "confirmPassword":this.resetForm.value.confirmPassword
          }
          this.changePassword.userResetPassword(reqOb).subscribe(res => {
            if(res.responseCode ===200){
              this.loading=false;
              this.toastr.success('',res.responseMessage,
              {timeOut:5000,progressBar:true})
              // this.toastr.success(res.responseMessage);
              this.router.navigate(['/foodHome']);
            }
          },(err)=>{
            this.loading=false;
            this.toastr.error('', err.error.responseMessage,
            { timeOut: 5000, progressBar: true });
          })
        }
} 
showHidePassword() {
  var pwdInput = this.password.nativeElement;
  if(pwdInput.value.length > 0){

    this.showPassword ? pwdInput.type = "password" : pwdInput.type = "text";
    this.showPassword = !this.showPassword;
  }

}
showHidePasswords() {
  var pwdInputs = this.passwords.nativeElement;
  if(pwdInputs.value.length > 0){

    this.showPasswords ? pwdInputs.type = "password" : pwdInputs.type = "text";
    this.showPasswords = !this.showPasswords;
  }

}
}


