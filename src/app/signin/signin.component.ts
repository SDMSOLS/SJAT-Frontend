import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgoService } from '../ngo.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';


@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {
  signinForm: FormGroup | any;
  @ViewChild('password') password: ElementRef | any;
  showPassword: boolean = false;
  userDetailsList: any;
  userId: any;
  saveBtn: any;
  name: any;
  email: any;
  mobileNumber: any;
  userpassword: any;
  constructor(private router: Router,private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService,) { }

  ngOnInit(): void {
    this.signinForm = this.fb.group({
      name: ['', ([Validators.required, Validators.minLength(2)])],
      email: ['', ([Validators.required])],
      password: ['', ([Validators.required])],
      mobileNumber: ['', ([Validators.required])],

    },);
    this.saveBtn= 1;

    this.getUserDetails()
  }
  showHidePassword() {
    var pwdInput = this.password.nativeElement;
    if (pwdInput.value.length > 0) {

      this.showPassword ? pwdInput.type = "password" : pwdInput.type = "text";
      this.showPassword = !this.showPassword;
    }

  }
  onClickAdd(): any {
    if (this.signinForm.valid) {
      const formdata = new FormData();
      formdata.append("name", this.signinForm.value.name);
      formdata.append("email", this.signinForm.value.email);
      formdata.append("password", this.signinForm.value.password);
      formdata.append("mobileNumber", this.signinForm.value.mobileNumber);
      this.httpService.saveUserData(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', "User ID Created",
            { timeOut: 5000, progressBar: true })
            this.signinForm.reset();
            setInterval( () => {
            window.location.reload();
          }, 2000);
            // this.router.navigate(['/login']);
            // window.location.reload();
          
          // this.modalRef1.hide();
        }
      });
    } else {
      this.toastr.error('', 'Please Fill valid data.',
        { timeOut: 5000, progressBar: true })
    }
  }
  getUserDetails() {
    this.httpService.getUserDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.userDetailsList = res.result;
       

      }
    })
  }
  public onClick2(data: any) {
    this.saveBtn = 0
    this.userId = data._id;

    this.name = data.name;
    this.email = data.email;
    this.userpassword = data.password;
    this.mobileNumber = data.mobileNumber;
  }

  public onClickToUpdate() {
    // if (this.editfaqForm.valid) {
      var req = {
        "name": this.signinForm.value.name,
        "email": this.signinForm.value.email,
        "mobileNumber": this.signinForm.value.mobileNumber,
        "password": this.signinForm.value.password,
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
            this.signinForm.reset();
            setInterval( () => {
              window.location.reload();
            }, 2000);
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
}
