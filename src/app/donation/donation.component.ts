import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from '../ngo.service';
import * as constants_url from "../apiUrls/const";


@Component({
  selector: 'app-donation',
  templateUrl: './donation.component.html',
  styleUrls: ['./donation.component.css']
})
export class DonationComponent {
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
  }
  
  
}
