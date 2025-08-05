import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NgoService } from '../ngo.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { interval } from 'rxjs';

@Component({
  selector: 'app-admin-header',
  templateUrl: './admin-header.component.html',
  styleUrls: ['./admin-header.component.css']
})
export class AdminHeaderComponent {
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
  role: any;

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
      this.router.navigate(['/editProfile']);

    }
    myStoryClick(){
      this.router.navigate(['/story']);

    }
    myAllStoryListClick(){
      this.router.navigate(['/news-all-list']);
    }
    loginClick(){
      this.router.navigate(['/login']);

    }
    categoryClick(){
      this.router.navigate(['/category']);

    }
    createUserClick(){
      this.router.navigate(['/signin']);

    }
    subCategoryClick(){
      this.router.navigate(['/subcategory']);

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
    onLogout() {
      // this.route.navigateByUrl('/account/login',{skipLocationChange:false}).then(()=>{
       if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        localStorage.setItem('logout', '0');
        localStorage.setItem('role', '0');
        this.router.navigate(['/']);
        this.interval = setInterval(() => {
          window.location.reload();

        },500)

  
       }
      // });
    }
  
  }