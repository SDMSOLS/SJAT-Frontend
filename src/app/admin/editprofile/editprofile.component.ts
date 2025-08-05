import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service'

@Component({
  selector: 'app-editprofile',
  templateUrl: './editprofile.component.html',
  styleUrls: ['./editprofile.component.css']
})
export class EditprofileComponent implements OnInit {
  form: FormGroup | any;
  
  userId: any;
  email: any;
  name: any;
  mobileNumber: any;
  @ViewChild('passwords') passwords: ElementRef;
  changePassForm: FormGroup | any;
  @ViewChild('password') password: ElementRef;
  @ViewChild('passwordss') passwordss: ElementRef;
  showPassword: boolean = false;
  showPasswords: boolean = false;
  showPasswordss: boolean = false;
  submitted = false;
  userpassword: string;

  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId');
    this.email = localStorage.getItem('userEmail');
    this.name = localStorage.getItem('userName');
    this.mobileNumber = localStorage.getItem('userMobileNumber'); 
    this.userpassword = localStorage.getItem('userPassword'); 
    this.form = new FormGroup({
      name: new FormControl('', [
        Validators.required,
      ]),
      email: new FormControl('', [
        Validators.required,
      ]),
      mobileNumber: new FormControl('', [
        Validators.required,
      ]),
      password: new FormControl('', [
        Validators.required,
      ]),
      
    
    });
    this.changePassForm = this.fb.group({
      oldPassword: ['', [Validators.required]],
      newPassword: ['', Validators.required],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
    
  }
  public onClickToUpdate() {
    // if (this.editfaqForm.valid) {
      var req = {
        "name": this.form.value.name,
        "email": this.form.value.email,
        "mobileNumber": this.form.value.mobileNumber,
        "password": this.form.value.password,
        "userId": this.userId
      }
      this.httpService.userUpdateProfile(req).subscribe((res) => {
        if (res.responseCode === 200) {
            localStorage.setItem('userEmail', res.result.email);
            localStorage.setItem('userName', res.result.name);
            localStorage.setItem('userMobileNumber', res.result.mobileNumber);
            localStorage.setItem('userPassword', res.result.password);
            this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
        } else {
          console.log("res==", res);
        }
      }, (err) => {
        this.toastr.error('', err.error.responseMessage,
            { timeOut: 5000, progressBar: true })

        alert(err.error.responseMessage);
      })
    // }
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
