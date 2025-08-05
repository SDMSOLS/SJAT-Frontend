import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NgoService } from '../ngo.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-left-aside',
  templateUrl: './left-aside.component.html',
  styleUrls: ['./left-aside.component.css']
})
export class LeftAsideComponent {
  interval:any;
  subAdminToken: any;
  term: any;
  cartDataList: any;
  cartListLength: any;
  userId: any;
  emailId: any;
  userName: any;
  logOut: any;
  public forgotPwdBox = false;
  userSearchAddress: any;
  role: any = 0;

  constructor(private fb: FormBuilder, private httpService: NgoService,private router: Router,private toastr: ToastrService) {
  
  }
    ngOnInit(): void {
     
      this.logOut = localStorage.getItem('logout');
     this.role =  localStorage.getItem('role');


      if (this.logOut == null || this.logOut == undefined || this.logOut == "undefined") {
        this.logOut = 0;
      }
      this.interval = setInterval(() => {
        this.userSearchAddress = localStorage.getItem('userSearchAddress');
        this.userId = localStorage.getItem('userId');
        this.emailId = localStorage.getItem('emailId');
        this.userName = localStorage.getItem('userName');
       
      },500)

   
    }
 
    viewProfileClick(){
      this.router.navigate(['/view-profile']);

    }
    ourWorkClick(){
      this.router.navigate(['/ourWork']);
      setInterval( () => {
        window.location.reload();
     }, 2000);
    }
    employeeDetailsClick(){
      this.router.navigate(['/EmployeeDetails']);
    }
    loginClick(){
      this.router.navigate(['/login']);

    }
    categoryClick(){
      this.router.navigate(['/category']);

    }
    changePasswordClick(){
      this.router.navigate(['/changePassword']);

    }
    galleryClick(){
      this.router.navigate(['/gallery']);

    }
    donerClick(){
      this.router.navigate(['/DonerDetails']);

    }
    memberClick(){
      this.router.navigate(['/MemberDetails']);

    }
    
    termsClick(){
      this.router.navigate(['/terms']);
  
    }
    aboutusClick(){
      this.router.navigate(['/about-us']);
  
    }
    privacyClick(){
      this.router.navigate(['/privacy']);
  
    }
    videoClick(){
      this.router.navigate(['/YtubeVideo']);
    }
    contactUsList(){
      this.router.navigate(['/contactUsList']);
    }
    missionvissionClick(){
      this.router.navigate(['/VisionAndMission']);
    }
    customerReviewClick(){
      this.router.navigate(['/customer-comment']);
    }
    
    onLogout() {
      // this.route.navigateByUrl('/account/login',{skipLocationChange:false}).then(()=>{
       if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        localStorage.setItem('logout', '0');
        // localStorage.setItem('role', '0');
        this.router.navigate(['/']);
        this.interval = setInterval(() => {
          window.location.reload();

        },500)

  
       }
      // });
    }
    faqClick(){
      this.router.navigate(['/FAQ']);
  
    }
  }
