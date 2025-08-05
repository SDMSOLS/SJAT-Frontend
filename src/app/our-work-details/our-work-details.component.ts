import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgoService } from '../ngo.service';
import { ToastrService } from 'ngx-toastr';
import * as constants_url from "../apiUrls/const";


@Component({
  selector: 'app-our-work-details',
  templateUrl: './our-work-details.component.html',
  styleUrls: ['./our-work-details.component.css']
})
export class OurWorkDetailsComponent {

  workDetails: any = [];
  imgUrl: any;
  
  constructor(private route: ActivatedRoute,
    private httpService: NgoService,
    private toastr: ToastrService,
    private fb: FormBuilder, private router: Router,) {

  }

  ngOnInit(): void {

  
    this.imgUrl = constants_url.imageUrl;
    this.getWorkDetailst();
  }
  getWorkDetailst(){
    this.httpService.getWorkDetailst().subscribe((res) => {
      if (res.responseCode === 200) {
        this.workDetails = res.result;
      }
    })
  }



}
