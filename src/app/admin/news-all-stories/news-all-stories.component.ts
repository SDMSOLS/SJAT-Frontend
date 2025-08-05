import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-news-all-stories',
  templateUrl: './news-all-stories.component.html',
  styleUrls: ['./news-all-stories.component.css']
})
export class NewsAllStoriesComponent {
  newsList: any;
  imgUrl: any;
  itemFilterForm: FormGroup | any;
  storyId: any;
  searchText:any;
  titles = 'Angular Search Using ng2-search-filter';
  constructor(private httpService: NgoService,
    private router: Router,
    private fb: FormBuilder,private toastr: ToastrService

  ) {
  }

  ngOnInit(): void {
    this.imgUrl = constants_url.imageUrl;
    this.itemFilterForm = this.fb.group({
      searchKeyword: [''],

    },);
    this.getAllStory()

  }

  getAllStory() {
    // const journalistId = localStorage.getItem('journalistId')
    var object = {
      "status": 1,
      "searchKeyword": this.itemFilterForm.value.searchKeyword,
    }
    this.httpService.getAllNewsStory(object).subscribe((res) => {
      if (res.responseCode === 200) {
        this.newsList = res.result;
       


      }
    })
  }
  public editStories(newsDetails:any) {
    if (newsDetails && newsDetails._id) {
      let headLine = newsDetails.headLine.indexOf('.') > -1 ? newsDetails.headLine.slice(0, (newsDetails.headLine.length - 1)) :
      newsDetails.headLine;
      this.router.navigate(['/myNews-edit', headLine.replace(/\s+/g, '-').replace(/\//g, '-'), newsDetails._id]);
      setInterval( () => {
        window.location.reload();
     }, 2000);
    }

        
  }

  public onDelete(storyId: any) {
    var req = {
      "id": storyId
    }
    console.log(req);
    this.httpService.deleteStory(req).subscribe((res) => {
      if (res.responseCode === 200) {
        this.toastr.success('', res.responseMessage,
        { timeOut: 5000, progressBar: true })
        this.getAllStory();
      } else {
        this.toastr.success('', res.responseMessage,
        { timeOut: 5000, progressBar: true })
        console.log("res==", res);
      }
    }, (err) => {
 
      this.toastr.error('', err.error.responseMessage,
      { timeOut: 5000, progressBar: true })
    })
  }
}
