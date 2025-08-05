import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { ToastrService } from 'ngx-toastr';
import { NgoService } from '../ngo.service';

@Component({
  selector: 'app-userOtpVerification',
  templateUrl: './userOtpVerification.component.html',
  styleUrls: ['./userOtpVerification.component.scss']
})
export class userOtpVerificationComponent implements OnInit {
  otp: string | any;
  showOtpComponent = true;
  getOtp:any;
  forgotLoading:boolean | any;
  email_id: string| any;;
  otpTime: any;
  clockTime: number| any;;
  timeNow: any;
  diffTime: any;
  dateinus: any;
  currentSystemTime: any;
  dateone: Date| any;
   @ViewChild('ngOtpInput', {static: false}) ngOtpInput: any;
  config = {
    allowNumbersOnly: false,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    inputStyles: {
      'width': '50px',
      'height': '50px'
    }
  };
 

  constructor(private route:Router,private httpService: NgoService,
   
     private toastr:ToastrService) { }

  ngOnInit() {
    this.email_id = localStorage.getItem("email")
    this.getOtpTime();
  }
 getOtpTime(){
    this.httpService.userGetOtpTime(this.email_id).subscribe(res => {
      if(res.responseCode === 200) {
        this.otpTime = res.result;
        this.timeNow = Date.now();
        // let recentSystemTime = new Date(this.timeNow).toLocaleString("en-US", { timeZone: "America/New_York" });
        // this.currentSystemTime = new Date(recentSystemTime);
        if(this.otpTime>=this.timeNow){
        this.diffTime = Math.abs(this.timeNow - this.otpTime);
        this.startTimer(this.diffTime);
     }else{
      this.startTimer(0);
      this.toastr.error("You need to resend OTP");
     }
    }
  })
}
  onClickVerify(){
    var reqOb={
      otp:this.getOtp,
      email:this.email_id
    }
    this.httpService.userVerifyOtp(reqOb).subscribe(res=> {
      if(res.responseCode==200) {
        this.toastr.success(res.responseMessage) ;
        this.route.navigate(['/riderResetPassword'])
      }else{
        this.toastr.error(res.responseMessage);
      }
    })
  }

  onResend(){
  var reqOb={
    "emailId":this.email_id
  }
  this.httpService.forgotPass(reqOb).subscribe(res=> {
    if(res.responseCode==200) {
      this.toastr.success(res.responseMessage)
      this.getOtpTime();
    }
  },(err)=> {
    this.toastr.error(err.error.responseMessage)
  })
}

  onOtpChange(otp: any) {
    this.getOtp = otp;
  }

  setVal(val: any) {
    this.ngOtpInput.setValue(val);
  }

  onConfigChange() {
    this.showOtpComponent = false;
    this.otp = null;
    setTimeout(() => {
      this.showOtpComponent = true;
    }, 0);
  }

   timeLeft: number | any;
  interval: any;
  startTimer(timerDate: any) {
  this.timeLeft=Math.round(timerDate/1000);
    this.interval = setInterval(() => {
      if(this.timeLeft > 0) {
        this.timeLeft--;
      } 
    },1000)
  }

}
