
import { Component, OnInit } from '@angular/core';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../../apiUrls/const";

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  aboutus: any;
  aboutId: any;
  visionList: any;
  misionList: any;
  imgUrl: any;

  constructor(private httpService: NgoService) { }

  ngOnInit(): void {
    this.imgUrl = constants_url.imageUrl;
    this.getAllAboutUs();
    this.getVisionMission();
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
  getVisionMission() {
    this.httpService.getAboutVisionMission().subscribe((res) => {
      if (res.responseCode === 200) {
        this.visionList = res.result.mission;
        this.misionList = res.result.vision;
       

      }
    })
  }
  
}
