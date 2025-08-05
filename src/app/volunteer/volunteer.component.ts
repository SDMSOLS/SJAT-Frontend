import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgoService } from '../ngo.service';
import { ToastrService } from 'ngx-toastr';
import * as constants_url from "../apiUrls/const";

@Component({
  selector: 'app-volunteer',
  templateUrl: './volunteer.component.html',
  styleUrls: ['./volunteer.component.scss']
})
export class VolunteerComponent implements OnInit {
  title = 'Angular Search Using ng2-search-filter';
  searchText: any;
  searchData: any = '';
  queryParamsCategoryId: any;
  categoryTitle: any;
  itemFilterForm: FormGroup | any;
  volunteerList: any;
  imgUrl: any;


  constructor(private route: ActivatedRoute,
    private httpService: NgoService,
    private toastr: ToastrService,
    private fb: FormBuilder, private router: Router,) {

  }

  ngOnInit(): void {
    this.itemFilterForm = this.fb.group({
      searchKeyword: [''],

    },);
    this.queryParamsCategoryId = (this.route.snapshot.queryParams['category'] == undefined)
      ? this.route.snapshot.paramMap.get('id')
      : this.route.snapshot.queryParams['category'];
    let name = this.route.snapshot.paramMap.get('title');
    this.categoryTitle = name;
    this.imgUrl = constants_url.imageUrl;
    this.getVolunteer();
  }
  getVolunteer() {

    this.httpService.getVolunteer().subscribe((res) => {
      if (res.responseCode === 200) {
        this.volunteerList = res.result;


      }
    })
  }

}

