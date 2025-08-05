import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";


@Component({
  selector: 'app-member-list',
  templateUrl: './member-list.component.html',
  styleUrls: ['./member-list.component.css']
})
export class MemberListComponent implements OnInit {
  employeedetailsList: any;
  imgUrl: any;
  constructor(private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }

  ngOnInit(): void {
    this.imgUrl = constants_url.imageUrl;
    this.getMemberDetails();
  }
  getMemberDetails() {
    this.httpService.getMemberDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.employeedetailsList = res.result;
      

      }
    })
  }
}
