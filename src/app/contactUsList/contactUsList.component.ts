import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service'

@Component({
  selector: 'app-contactUsList',
  templateUrl: './contactUsList.component.html',
  styleUrls: ['./contactUsList.component.scss']
})
export class contactUsListComponent implements OnInit {
  searchData: any = '';
  contactUsList:any;
  constructor(private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService

  ) { }

  ngOnInit(): void {
  this.getContactUsList();
  }
  getContactUsList(){
    
    var reqOb = {
      "searchKey": this.searchData
    }
    this.httpService.getContactUsList(/* reqOb */).subscribe((res) => {
      if (res.responseCode === 200) {
        //var iFrameYoutube = document.getElementById("iFrameYoutube") as HTMLIFrameElement
        this.contactUsList = res.result;
      }
    })
  }
}
