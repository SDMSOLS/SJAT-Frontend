import { Component } from '@angular/core';
import { NgoService } from '../ngo.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as constants_url from "../apiUrls/const";


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  aboutus: any;
  aboutId: any;
  imgUrl: any;
  reviewsList: any;
  
  constructor(private httpService: NgoService,
    private router: Router,
    private fb: FormBuilder

  ) {
  }

  ngOnInit(): void {
 
    this.imgUrl = constants_url.imageUrl;
    this.getAllAboutUs()
    this.getRiview();

  }
  getRiview() {
    this.httpService.getReview().subscribe((res) => {
      if (res.responseCode === 200) {
        this.reviewsList = res.result;
       

      }
    })
  }
  getAllAboutUs() {
    var allReq = {
      "userType": 'aboutUs'
    }
    this.httpService.getAboutus(allReq)
      .subscribe((res) => {
        if (res.responseCode === 200) {
          this.aboutus = res.result.body;
          this.aboutId = res.result._id;
        }
      });
  }


}
