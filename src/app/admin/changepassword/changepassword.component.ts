import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
@Component({
  selector: 'app-changepassword',
  templateUrl: './changepassword.component.html',
  styleUrls: ['./changepassword.component.css']
})
export class ChangepasswordComponent implements OnInit {
  changePassForm: FormGroup | any;
  @ViewChild('password') password: ElementRef | any;
  @ViewChild('passwords') passwords: ElementRef | any;
  @ViewChild('passwordss') passwordss: ElementRef | any;
  showPassword: boolean = false;
  showPasswords: boolean = false;
  showPasswordss: boolean = false;
  userId: any;
  submitted = false;
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }

  ngOnInit(): void {
    this.changePassForm = this.fb.group({
      oldPassword: ['', [Validators.required]],
      newPassword: ['', Validators.required],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  onChangePassword() {
    if (this.changePassForm.value.newPassword != this.changePassForm.value.confirmPassword) {
      this.toastr.error('New Password and Confirm Password Must be Same');
    } else {
      this.submitted = true;
      // console.log(this.changePassForm.value.oldPassword,this.changePassForm.value.newPassword)
      if (this.changePassForm.valid) {
        var reqOb = {
          "oldPassword": this.changePassForm.value.oldPassword,
          "newPassword": this.changePassForm.value.newPassword,
          "userId": this.userId,
        }
        this.httpService.changePassword(reqOb).subscribe((res) => {
          if (res.responseCode == 200) {
            this.toastr.success(res.responseMessage);
            this.changePassForm.reset();
          }
        }, (err) => {
          this.toastr.error(err.error.responseMessage)
          // this.modalRef.hide();
        })
      }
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
  showHidePasswordss() {
    var pwdInputs = this.passwordss.nativeElement;
    if(pwdInputs.value.length > 0){
  
      this.showPasswordss ? pwdInputs.type = "password" : pwdInputs.type = "text";
      this.showPasswordss = !this.showPasswordss;
    }
  
  }
  

}
